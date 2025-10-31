-- Database schema for Render MySQL import
-- This file is ready to import into an existing database on Render

-- Users table for public users
CREATE TABLE IF NOT EXISTS users (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    email VARCHAR(150) UNIQUE NOT NULL,
    password_hash VARCHAR(255) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Pets available for adoption
CREATE TABLE IF NOT EXISTS pets_for_adoption (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    type ENUM('dog', 'cat', 'bird', 'rabbit', 'other') NOT NULL,
    breed VARCHAR(100),
    age VARCHAR(50),
    gender ENUM('male', 'female'),
    size ENUM('small', 'medium', 'large'),
    description TEXT,
    image_path VARCHAR(255),
    shelter_name VARCHAR(150),
    shelter_contact VARCHAR(150),
    status ENUM('available', 'adopted') DEFAULT 'available',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Lost pets reports
CREATE TABLE IF NOT EXISTS lost_pets (
    id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT,
    name VARCHAR(100),
    type ENUM('dog', 'cat', 'bird', 'rabbit', 'other') NOT NULL,
    breed VARCHAR(100),
    description TEXT,
    last_seen_location TEXT NOT NULL,
    last_seen_date DATE NOT NULL,
    image_path VARCHAR(255),
    contact_info VARCHAR(150) NOT NULL,
    status ENUM('pending', 'approved', 'found') DEFAULT 'pending',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE SET NULL
);

-- Found pets reports
CREATE TABLE IF NOT EXISTS found_pets (
    id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT,
    type ENUM('dog', 'cat', 'bird', 'rabbit', 'other') NOT NULL,
    breed VARCHAR(100),
    description TEXT,
    found_location TEXT NOT NULL,
    found_date DATE NOT NULL,
    image_path VARCHAR(255),
    contact_info VARCHAR(150) NOT NULL,
    status ENUM('pending', 'approved', 'reunited') DEFAULT 'pending',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE SET NULL
);

-- Admins table
CREATE TABLE IF NOT EXISTS admins (
    id INT AUTO_INCREMENT PRIMARY KEY,
    username VARCHAR(50) UNIQUE NOT NULL,
    password_hash VARCHAR(255) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Insert default admin (username: admin, password: admin123)
INSERT INTO admins (username, password_hash) VALUES 
('admin', '$2y$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi')
ON DUPLICATE KEY UPDATE username=username;

-- Insert sample pets
INSERT INTO pets_for_adoption (name, type, breed, age, gender, size, description, image_path, shelter_name, shelter_contact) VALUES
('Buddy', 'dog', 'Golden Retriever', '2 years', 'male', 'large', 'Friendly and energetic golden retriever looking for a forever home. Loves playing fetch and going for walks.', 'uploads/buddy.jpg', 'Happy Paws Shelter', 'contact@happypaws.org'),
('Mittens', 'cat', 'Domestic Shorthair', '1 year', 'female', 'small', 'Sweet and affectionate cat who enjoys cuddling and playing with toys. Good with children.', 'uploads/mittens.jpg', 'Cat Rescue Center', 'info@catrescue.org'),
('Max', 'dog', 'Beagle', '3 years', 'male', 'medium', 'Curious and friendly beagle who loves exploring. House trained and knows basic commands.', 'uploads/max.jpg', 'City Animal Shelter', 'shelter@city.gov')
ON DUPLICATE KEY UPDATE name=name;

