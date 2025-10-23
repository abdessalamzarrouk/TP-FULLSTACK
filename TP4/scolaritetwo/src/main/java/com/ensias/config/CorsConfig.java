package com.ensias.config; // Assurez-vous que le package est correct (ex: votre package principal)

import org.springframework.context.annotation.Configuration;
import org.springframework.web.servlet.config.annotation.CorsRegistry;
import org.springframework.web.servlet.config.annotation.WebMvcConfigurer;

@Configuration
public class CorsConfig implements WebMvcConfigurer {

    @Override
    public void addCorsMappings(CorsRegistry registry) {
        registry.addMapping("/**") // Applique la configuration à toutes les routes
                .allowedOrigins("http://localhost:3000") // L'origine de votre application React
                .allowedMethods("GET", "POST", "PUT", "DELETE", "OPTIONS") // Autoriser toutes les méthodes, y compris OPTIONS
                .allowedHeaders("*") // Autoriser tous les en-têtes
                .allowCredentials(true); // Autoriser les cookies/sessions si nécessaire
    }
}
