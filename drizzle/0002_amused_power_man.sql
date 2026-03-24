CREATE TABLE "audit_log" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"type" varchar(50) NOT NULL,
	"module" varchar(100) NOT NULL,
	"action" varchar(255) NOT NULL,
	"description" varchar(500),
	"resource" varchar(255),
	"resource_id" varchar(100),
	"created_by_id" varchar(100),
	"user_email" varchar(100),
	"ip" varchar(45),
	"user_agent" varchar(500),
	"success" boolean NOT NULL,
	"error_message" varchar(500),
	"response_time" integer,
	"created_at" timestamp DEFAULT now() NOT NULL
);
