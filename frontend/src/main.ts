import { bootstrapApplication } from '@angular/platform-browser';
import { provideHttpClient } from '@angular/common/http';
import { provideRouter } from '@angular/router';

// Menggunakan nama file asli sesuai arsitektur folder kamu
import { AppComponent } from './app/app';
import { TaskListComponent } from './app/features/tasks/task-list/task-list';
import { TaskFormComponent } from './app/features/tasks/task-form/task-form';
import { TaskDetailComponent } from './app/features/tasks/task-detail/task-detail';

const routes = [
  { path: '', redirectTo: 'tasks', pathMatch: 'full' as const },
  { path: 'tasks', component: TaskListComponent },
  { path: 'tasks/new', component: TaskFormComponent },
  { path: 'tasks/edit/:id', component: TaskFormComponent },
  { path: 'tasks/:id', component: TaskDetailComponent },
  { path: '**', redirectTo: 'tasks' }
];

bootstrapApplication(AppComponent, {
  providers: [
    provideHttpClient(),
    provideRouter(routes)
  ]
}).catch(err => console.error(err));