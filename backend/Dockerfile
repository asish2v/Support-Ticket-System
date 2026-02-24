FROM python:3.10

WORKDIR /app

# Install netcat so we can wait for DB
RUN apt-get update && apt-get install -y netcat-openbsd

COPY requirements.txt .
RUN pip install --no-cache-dir -r requirements.txt

COPY . .

EXPOSE 8000