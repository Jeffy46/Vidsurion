FROM eclipse-temurin:25-jdk AS build
WORKDIR /app

COPY mvnw pom.xml ./
COPY .mvn .mvn
RUN chmod +x mvnw && ./mvnw dependency:go-offline -B

COPY src src
RUN ./mvnw package -DskipTests -B

FROM eclipse-temurin:25-jre
WORKDIR /app

RUN groupadd --system app && useradd --system --gid app app
COPY --from=build /app/target/*.jar app.jar
RUN chown app:app app.jar
USER app

ENV SERVER_PORT=8080 \
    SESSION_COOKIE_SAME_SITE=none \
    SESSION_COOKIE_SECURE=true \
    JPA_SHOW_SQL=false \
    JPA_DDL_AUTO=validate

EXPOSE 8080

ENTRYPOINT ["java", "-jar", "/app/app.jar"]
