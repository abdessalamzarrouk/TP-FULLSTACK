# Scolarité Two - Spring Boot REST API

## Overview
This is a Spring Boot application implementing a REST API for managing educational modules (Module), courses (Cours), and cars (Voiture) as per TP7 requirements starting from question 11.

## Entities

### Voiture Entity
Located in `com.ensias.cours.modele` package:
- **id**: Long (auto-generated primary key)
- **marque**: String (car brand)
- **modele**: String (car model)
- **couleur**: String (car color)
- **immatricule**: String (license plate)
- **annee**: int (year)
- **prix**: int (price)

## REST Endpoints

### Voiture REST API
- `GET /voitures` - Get all cars
- `GET /voitures/{id}` - Get a specific car by ID
- `POST /voitures` - Create a new car
- `PUT /voitures/{id}` - Update an existing car
- `DELETE /voitures/{id}` - Delete a car

### Module REST API
- `GET /modules` - Get all modules
- `GET /modules/{id}` - Get a specific module by ID
- `POST /modules` - Create a new module
- `PUT /modules/{id}` - Update an existing module
- `DELETE /modules/{id}` - Delete a module

### Cours REST API
- `GET /modules/{id}/cours` - Get all courses for a specific module
- `GET /modules/{moduleId}/cours/{id}` - Get a specific course
- `POST /modules/{moduleId}/cours` - Create a new course for a module
- `PUT /modules/{moduleId}/cours/{id}` - Update a course
- `DELETE /modules/{moduleId}/cours/{id}` - Delete a course

## Architecture

### Layers
1. **Entity Layer**: JPA entities with Lombok annotations
2. **Repository Layer**: Spring Data JPA repositories extending CrudRepository
3. **Service Layer**: Business logic and data access
4. **Controller Layer**: REST controllers handling HTTP requests

### Key Features
- Uses H2 in-memory database for development
- JPA/Hibernate for ORM
- Lombok for reducing boilerplate code
- Spring Boot auto-configuration
- Swagger UI available via springdoc-openapi

## Running the Application

### Prerequisites
- Java 17 or higher
- Maven

### Steps
1. Navigate to the project directory:
   ```bash
   cd /path/to/scolaritetwo
   ```

2. Run the application:
   ```bash
   ./mvnw spring-boot:run
   ```

3. The application will start on port 8082 (or 8080 if 8082 is busy)

4. Access the application:
   - REST API: `http://localhost:8082`
   - H2 Console: `http://localhost:8082/h2-console`
   - Swagger UI: `http://localhost:8082/swagger-ui.html`

### Database Configuration
The application uses H2 in-memory database by default:
- JDBC URL: `jdbc:h2:mem:testbd`
- Username: `SA`
- Password: (empty)

## Testing the API

### Example API Calls

#### Create a new car:
```bash
curl -X POST http://localhost:8082/voitures \
  -H "Content-Type: application/json" \
  -d '{
    "marque": "Toyota",
    "modele": "Camry",
    "couleur": "Blue",
    "immatricule": "ABC123",
    "annee": 2023,
    "prix": 25000
  }'
```

#### Get all cars:
```bash
curl -X GET http://localhost:8082/voitures
```

#### Get a specific car:
```bash
curl -X GET http://localhost:8082/voitures/1
```

## Implementation Notes

### Package Structure Adaptation
- Original PDF uses `com.cous.modele`
- Adapted to use `com.ensias.cours.modele` as per project requirements

### Components Created (Question 11 onwards)
1. **VoitureRepository**: JPA repository interface
2. **VoitureService**: Service layer for business logic
3. **VoitureController**: REST controller with CRUD endpoints
4. **Fixed Voiture entity**: Removed unnecessary @NonNull annotations from primitive fields

### Build and Compilation
The project builds successfully with Maven:
```bash
./mvnw clean package -DskipTests
```

All implementations follow Spring Boot best practices and the MVC pattern as specified in the PDF tutorial.