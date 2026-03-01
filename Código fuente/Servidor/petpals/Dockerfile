FROM openjdk:17-jdk-slim

COPY target/petpals-0.0.1-SNAPSHOT.jar app.jar

EXPOSE 8080

ENV MONGODB_URI=mongodb+srv://arso:arso@cluster0.irymjbo.mongodb.net/cluster0

ENTRYPOINT ["java","-jar","app.jar"]