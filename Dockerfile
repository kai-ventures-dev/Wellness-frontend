# Use Python 3.9 slim image
FROM python:3.9-slim

# Set working directory
WORKDIR /app

# Copy requirements file
COPY requirements.txt .

# Install dependencies
RUN pip install -r requirements.txt

# Copy the entire application
COPY . .

# Copy the .env file
COPY .env .

# Expose port 8080
EXPOSE 8080

# Command to run the application
CMD streamlit run Home.py --server.port 8080 --server.address 0.0.0.0 