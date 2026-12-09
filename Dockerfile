FROM node:22-alpine AS frontend-build
WORKDIR /workspace
RUN corepack enable && corepack prepare pnpm@11.25.0 --activate
COPY . .
RUN pnpm install --frozen-lockfile && pnpm build

FROM maven:3.9.9-eclipse-temurin-21 AS backend-build
WORKDIR /workspace/backend
COPY backend/ ./
COPY --from=frontend-build /workspace/dist/ ./src/main/resources/static/
RUN chmod +x mvnw && ./mvnw -B -DskipTests package

FROM eclipse-temurin:21-jre
WORKDIR /app
COPY --from=backend-build /workspace/backend/target/casa-brisa-api.jar /app/app.jar
ENV PORT=3000
EXPOSE 3000
ENTRYPOINT ["sh", "-c", "java -Dserver.port=${PORT:-3000} -jar /app/app.jar"]
