package main

import "testing"

func TestAllowedOrigin(t *testing.T) {
	ok := []string{
		"http://localhost:5173",
		"http://localhost:5174",
		"https://sms-adffporfd-umesh160221.vercel.app",
		"https://sms-gqg54rj44-umesh160221.vercel.app",
		"https://sms-git-cursor-go-course-week-16-d20d-umesh160221.vercel.app",
	}
	for _, origin := range ok {
		if !allowedOrigin(origin) {
			t.Errorf("expected allow %s", origin)
		}
	}

	extraCORSOrigins = parseCORSOrigins("https://smsrepo-demo.vercel.app, https://other.example")
	if !allowedOrigin("https://smsrepo-demo.vercel.app") {
		t.Fatal("expected CORS_ORIGINS entry to be allowed")
	}
	extraCORSOrigins = nil

	deny := []string{
		"http://127.0.0.1:5173",
		"https://evil.example",
		"https://sms-gqg54rj44-otheruser.vercel.app",
		"http://sms-gqg54rj44-umesh160221.vercel.app",
	}
	for _, origin := range deny {
		if allowedOrigin(origin) {
			t.Errorf("expected deny %s", origin)
		}
	}
}
