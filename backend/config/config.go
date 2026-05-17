package config

import (
	"fmt"
	"log"
	"os" 
	"task-manager-backend/models"

	"gorm.io/driver/postgres"
	"gorm.io/gorm"
)

var DB *gorm.DB


func getEnv(key, defaultValue string) string {
	value := os.Getenv(key)
	if len(value) == 0 {
		return defaultValue
	}
	return value
}

func InitDB() *gorm.DB {
	
	host := getEnv("DB_HOST", "localhost")
	user := getEnv("DB_USER", "postgres")
	password := getEnv("DB_PASSWORD", "postgres") 
	dbName := getEnv("DB_NAME", "task_manager")
	port := getEnv("DB_PORT", "5432")

	
	dsn := fmt.Sprintf("host=%s user=%s password=%s dbname=%s port=%s sslmode=disable TimeZone=Asia/Jakarta",
		host, user, password, dbName, port)

	
	db, err := gorm.Open(postgres.Open(dsn), &gorm.Config{})
	if err != nil {
		log.Panic("Gagal menghubungkan ke database PostgreSQL: ", err)
	}

	log.Println("Koneksi ke PostgreSQL sukses!")

	
	err = db.AutoMigrate(&models.Task{})
	if err != nil {
		log.Panic("Gagal melakukan migrasi tabel PostgreSQL: ", err)
	} else {
		log.Println("Migrasi tabel PostgreSQL berhasil, tabel siap digunakan!")
	}

	DB = db
	return db
}