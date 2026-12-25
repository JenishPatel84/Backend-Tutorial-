# 📁 Node.js Path Module – File Path Analyzer

A beginner-friendly Node.js project demonstrating the use of the built-in **Path Module**. This project helps students understand how to create, join, resolve, analyze, and normalize file paths using Node.js.

## 🎯 Project Objective

The main objective of this project is to understand how Node.js handles file and directory paths across different operating systems.

Instead of manually manipulating file paths, we use the built-in `path` module to perform path-related operations efficiently and reliably.

## 🛠️ Technologies Used

- **Node.js** – JavaScript runtime environment.
- **Path Module** – Built-in Node.js module.
- **JavaScript** – Programming language.

No external npm packages are required.

## 📂 Project Structure

```text
PathManager/
│
├── index.js
│
├── package.json
│
└── README.md
```

## 🚀 Getting Started

### 1. Clone the Repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
```

### 2. Navigate to the Project Folder

```bash
cd PathManager
```

### 3. Initialize the Project (if package.json is not included)

```bash
npm init -y
```

### 4. Run the Project

```bash
node index.js
```

## 📚 Path Module Concepts Covered

This project covers eight important methods of the Node.js Path Module.

### 1. `path.join()`

Combines multiple path segments into a single path.

```javascript
path.join('DevTrack', 'backend', 'uploads', 'resume.pdf');
```

### 2. `path.resolve()`

Converts path segments into an absolute path.

```javascript
path.resolve('DevTrack', 'backend', 'uploads', 'resume.pdf');
```

### 3. `path.basename()`

Extracts the filename from a given path.

```javascript
path.basename('DevTrack/backend/uploads/resume.pdf');
```

Output: `resume.pdf`

### 4. `path.dirname()`

Returns the directory name of a given path.

```javascript
path.dirname('DevTrack/backend/uploads/resume.pdf');
```

Output: `DevTrack/backend/uploads`

### 5. `path.extname()`

Extracts the file extension.

```javascript
path.extname('DevTrack/backend/uploads/resume.pdf');
```

Output: `.pdf`

### 6. `path.parse()`

Breaks a complete path into separate components.

```javascript
path.parse('DevTrack/backend/uploads/resume.pdf');
```

Returns an object containing:

- root
- dir
- base
- ext
- name

### 7. `path.isAbsolute()`

Checks whether a given path is absolute or relative.

```javascript
path.isAbsolute('DevTrack/backend/uploads/resume.pdf');
```

Output: `false`

### 8. `path.normalize()`

Cleans unnecessary path segments and repeated separators.

```javascript
path.normalize('DevTrack/backend/uploads/../images//profile.png');
```

## 💻 Sample Output

Example output on a Linux-based operating system:

```text
========== FILE PATH ANALYZER ==========

1. JOIN PATH:
DevTrack/backend/uploads/resume.pdf

2. ABSOLUTE PATH:
/your/current/directory/DevTrack/backend/uploads/resume.pdf

3. FILE NAME:
resume.pdf

4. DIRECTORY NAME:
DevTrack/backend/uploads

5. FILE EXTENSION:
.pdf

6. PARSED PATH:
{
  root: '',
  dir: 'DevTrack/backend/uploads',
  base: 'resume.pdf',
  ext: '.pdf',
  name: 'resume'
}

7. IS ABSOLUTE:
false

8. NORMALIZED PATH:
DevTrack/backend/images/profile.png

========== ANALYSIS COMPLETED ==========
```

*Note: Absolute paths and path separators may differ depending on your operating system and current working directory.*

## 🎓 Learning Outcomes

After completing this project, students will understand:

- How to import and use built-in Node.js modules.
- How file and directory paths work.
- Difference between relative and absolute paths.
- Difference between `path.join()` and `path.resolve()`.
- How to extract filenames, directories, and extensions.
- How to analyze paths using `path.parse()`.
- How to normalize file paths.
- Why the Path Module is important in backend development.

## 🔥 Future Improvements

Students can extend this project by adding:

- User input to analyze custom file paths.
- Interactive command-line menus.
- File extension validation.
- File path analysis for multiple files.
- Integration with the Node.js File System (`fs`) module.

## 👨‍💻 Who Is This Project For?

- Beginners learning Node.js.
- Students learning Backend Development.
- Developers practicing Node.js built-in modules.
- Anyone preparing for Node.js interviews.

## ⭐ Support

If you find this project helpful for learning Node.js, consider giving this repository a ⭐ on GitHub.

**Keep Learning. Keep Building. Keep Growing! 🚀**