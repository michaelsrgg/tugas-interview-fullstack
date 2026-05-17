import { Component, OnInit, ChangeDetectorRef } from '@angular/core'; 
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms'; // <-- WAJIB ditambahkan untuk [(ngModel)]
import { Router } from '@angular/router';
import { TaskService } from '../../../core/services/task.service';
import { Task } from '../../../shared/models/task.model';

@Component({
  selector: 'app-task-list',
  standalone: true,
  imports: [CommonModule, FormsModule], // <-- Daftarkan FormsModule di sini
  templateUrl: './task-list.html',
  styleUrls: ['./task-list.css']
})
export class TaskListComponent implements OnInit {
  tasks: Task[] = [];
  isLoading: boolean = true;
  errorMessage: string = '';
  
  // State untuk menyimpan status filter yang dipilih (default: 'all')
  selectedStatus: string = 'all'; 

  constructor(
    private taskService: TaskService,
    private router: Router,
    private cdr: ChangeDetectorRef 
  ) {}

  ngOnInit(): void {
    this.loadTasks();
  }

  loadTasks(): void {
    this.isLoading = true;
    this.errorMessage = '';
    
    this.taskService.getAllTasks().subscribe({
      next: (data: any) => {
        console.log('Memproses data di frontend:', data);
        
        if (Array.isArray(data)) {
          this.tasks = data;
        } else if (data && typeof data === 'object' && Array.isArray(data.data)) {
          this.tasks = data.data;
        } else if (data && typeof data === 'object') {
          this.tasks = Object.values(data);
        } else {
          this.tasks = [];
        }
        
        this.isLoading = false;
        this.cdr.detectChanges();
      },
      error: (err) => {
        console.error('Error jaringan:', err);
        this.errorMessage = 'Gagal memuat daftar tugas.';
        this.isLoading = false;
        this.cdr.detectChanges();
      }
    });
  }

  // Getter helper untuk menyaring tugas berdasarkan status secara dinamis di HTML
  get filteredTasks(): Task[] {
    if (this.selectedStatus === 'all') {
      return this.tasks;
    }
    return this.tasks.filter(task => task.status === this.selectedStatus);
  }

  deleteTask(id: number | undefined): void {
    if (!id) return;
    
    if (confirm('Apakah kamu yakin ingin menghapus tugas ini?')) {
      this.taskService.deleteTask(id).subscribe({
        next: () => {
          this.loadTasks();
        },
        error: (err) => {
          alert('Gagal menghapus tugas');
          console.error(err);
        }
      });
    }
  }

  goToCreateForm(): void {
    this.router.navigate(['/tasks/new']);
  }

  goToEditForm(id: number | undefined): void {
    if (id) this.router.navigate([`/tasks/edit/${id}`]);
  }

  goToDetail(id: number | undefined): void {
    if (id) this.router.navigate([`/tasks/${id}`]);
  }
}