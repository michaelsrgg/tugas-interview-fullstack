package models

import (
	"time"
)


type Task struct {
	ID          uint      `gorm:"primaryKey;autoIncrement" json:"id"`
	Title       string    `gorm:"not null" json:"title"`
	Description string    `json:"description"`
	Status      string    `gorm:"type:text;default:'pending'" json:"status"` 
	CreatedAt   time.Time `json:"created_at"`
}