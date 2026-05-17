import { Component, OnInit, ChangeDetectorRef } from '@angular/core'; 
import { CommonModule } from '@angular/common'; 
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms'; 
import { ActivatedRoute, Router } from '@angular/router';
import { TaskService } from '../../../core/services/task.service';
import { Task } from '../../../shared/models/task.model';

@Component({
  selector: 'app-task-form',
  standalone: true,          
  imports: [CommonModule, ReactiveFormsModule], 
  templateUrl: './task-form.html',
  styleUrls: ['./task-form.css']
})
export class TaskFormComponent implements OnInit {
  taskForm!: FormGroup;
  isEditMode: boolean = false;
  taskId!: number;
  isLoading: boolean = false;

  constructor(
    private fb: FormBuilder,
    private taskService: TaskService,
    private router: Router,
    private route: ActivatedRoute,
    private cdr: ChangeDetectorRef 
  ) {}

  ngOnInit(): void {
    this.initForm();
    
    
    const idParam = this.route.snapshot.paramMap.get('id');
    if (idParam) {
      this.isEditMode = true;
      this.taskId = +idParam;
      this.loadTaskDetails(this.taskId);
    }
  }

  
  initForm(): void {
    this.taskForm = this.fb.group({
      title: ['', [Validators.required, Validators.minLength(3)]],
      description: [''],
      status: ['pending', Validators.required]
    });
  }

 
  loadTaskDetails(id: number): void {
    this.isLoading = true;
    this.taskService.getTaskById(id).subscribe({
      next: (task: any) => {
        console.log('Data mentah untuk form edit:', task);

       
        let targetTask = task;
        if (task && task.data && !task.title) {
          targetTask = task.data;
        }

        if (targetTask) {
          this.taskForm.patchValue({
            title: targetTask.title,
            description: targetTask.description,
            status: targetTask.status || 'pending'
          });
        }
        
        this.isLoading = false;

        
        this.cdr.detectChanges();
      },
      error: (err) => {
        console.error('Gagal memuat detail tugas:', err);
        alert('Gagal mengambil data tugas');
        this.isLoading = false;
        this.cdr.detectChanges();
        this.router.navigate(['/tasks']);
      }
    });
  }

  
  onSubmit(): void {
    if (this.taskForm.invalid) {
      return;
    }

    this.isLoading = true;
    const taskData: Task = this.taskForm.value;

    if (this.isEditMode) {
      // Jalankan aksi UPDATE
      this.taskService.updateTask(this.taskId, taskData).subscribe({
        next: () => {
          alert('Tugas berhasil diperbarui!');
          this.router.navigate(['/tasks']);
        },
        error: (err) => {
          this.isLoading = false;
          console.error('Gagal memperbarui data:', err);
          this.cdr.detectChanges();
        }
      });
    } else {
      
      this.taskService.createTask(taskData).subscribe({
        next: () => {
          alert('Tugas baru berhasil ditambahkan!');
          this.router.navigate(['/tasks']);
        },
        error: (err) => {
          this.isLoading = false;
          console.error('Gagal menambah data:', err);
          this.cdr.detectChanges();
        }
      });
    }
  }

  
  onCancel(): void {
    this.router.navigate(['/tasks']);
  }
}