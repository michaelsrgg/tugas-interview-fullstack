package repositories

import (
	"task-manager-backend/models"
	"gorm.io/gorm"
)


type TaskRepository interface {
	GetAll() ([]models.Task, error)
	GetByID(id uint) (models.Task, error)
	Create(task *models.Task) error
	Update(task *models.Task) error
	Delete(id uint) error
}

type taskRepository struct {
	db *gorm.DB
}


func NewTaskRepository(db *gorm.DB) TaskRepository {
	return &taskRepository{db: db}
}

func (r *taskRepository) GetAll() ([]models.Task, error) {
	var tasks []models.Task
	err := r.db.Find(&tasks).Error
	return tasks, err
}

func (r *taskRepository) GetByID(id uint) (models.Task, error) {
	var task models.Task
	err := r.db.First(&task, id).Error
	return task, err
}

func (r *taskRepository) Create(task *models.Task) error {
	return r.db.Create(task).Error
}

func (r *taskRepository) Update(task *models.Task) error {
	return r.db.Save(task).Error
}

func (r *taskRepository) Delete(id uint) error {
	return r.db.Delete(&models.Task{}, id).Error
}