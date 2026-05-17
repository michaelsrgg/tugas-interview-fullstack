package routes

import (
	"task-manager-backend/handlers"
	"time"

	"github.com/gin-contrib/cors"
	"github.com/gin-gonic/gin"
)

func SetupRouter(handler *handlers.TaskHandler) *gin.Engine {
	r := gin.Default()

	
	r.Use(cors.New(cors.Config{
		AllowOrigins:     []string{"http://localhost:4200"},
		AllowMethods:     []string{"GET", "POST", "PUT", "DELETE", "OPTIONS"},
		AllowHeaders:     []string{"Origin", "Content-Type", "Accept", "Authorization"},
		ExposeHeaders:    []string{"Content-Length"},
		AllowCredentials: true,
		MaxAge:           12 * time.Hour,
	}))

	
	api := r.Group("/api")
	{
		api.GET("/tasks", handler.GetAll)          
		api.GET("/tasks/:id", handler.GetByID)     
		api.POST("/tasks", handler.Create)          
		api.PUT("/tasks/:id", handler.Update)       
		api.DELETE("/tasks/:id", handler.Delete)   
	}

	return r
}