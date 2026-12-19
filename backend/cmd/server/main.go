package main

import (
	"log"
	"strings"

	"student-management-system/internal/config"
	"student-management-system/internal/database"
	"student-management-system/internal/routes"
	"student-management-system/internal/utils"

	"github.com/gin-contrib/cors"
	"github.com/gin-gonic/gin"
)

var extraCORSOrigins []string

// allowedOrigin lets local Vite, this project's Vercel URLs, and CORS_ORIGINS call the API.
func allowedOrigin(origin string) bool {
	switch origin {
	case "http://localhost:5173", "http://localhost:5174":
		return true
	}
	for _, allowed := range extraCORSOrigins {
		if origin == allowed {
			return true
		}
	}
	return strings.HasPrefix(origin, "https://sms-") &&
		strings.HasSuffix(origin, "-umesh160221.vercel.app")
}

func parseCORSOrigins(raw string) []string {
	if strings.TrimSpace(raw) == "" {
		return nil
	}
	parts := strings.Split(raw, ",")
	out := make([]string, 0, len(parts))
	for _, part := range parts {
		origin := strings.TrimSpace(part)
		if origin != "" {
			out = append(out, origin)
		}
	}
	return out
}

func main() {
	cfg := config.LoadConfig()
	extraCORSOrigins = parseCORSOrigins(cfg.CORSOrigins)

	if cfg.JWTSecret == "" {
		log.Fatal("JWT_SECRET is required")
	}
	utils.SetJWTSecret(cfg.JWTSecret)

	database.Connect(cfg)

	router := gin.Default()
	router.Use(cors.New(cors.Config{
		AllowOriginFunc: allowedOrigin,
		AllowMethods: []string{
			"GET",
			"POST",
			"PUT",
			"DELETE",
			"OPTIONS",
		},
		AllowHeaders: []string{
			"Origin",
			"Content-Type",
			"Authorization",
		},
		ExposeHeaders: []string{
			"Content-Length",
		},
		AllowCredentials: true,
	}))

	routes.SetupRoutes(router)

	addr := ":" + cfg.Port
	log.Printf("Server running on port %s\n", cfg.Port)
	if err := router.Run(addr); err != nil {
		log.Fatal("Failed to start server:", err)
	}
}
