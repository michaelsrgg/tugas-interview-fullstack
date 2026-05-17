package main

import (
	"task-manager-backend/config"
	"task-manager-backend/handlers"
	"task-manager-backend/repositories"
	"task-manager-backend/routes"
)

func main() {
	
	db := config.InitDB()

	
	taskRepo := repositories.NewTaskRepository(db)

	
	taskHandler := handlers.NewTaskHandler(taskRepo)

	
	r := routes.SetupRouter(taskHandler)

	
	r.Run(":8080")
}