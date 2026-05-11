# Team Collaboration Guide: Health Vault

To work on this project with your teammates, follow these steps to set up a shared repository.

## 1. Export the Project
Download the current project files from Firebase Studio as a ZIP file and extract them to your local computer.

## 2. Set Up a GitHub Repository
1.  **Create a Repo:** Go to [GitHub](https://github.com) and create a new private or public repository named `health-vault-carecloud`.
2.  **Initialize Git:** Open your terminal in the extracted project folder and run:
    ```bash
    git init
    git add .
    git commit -m "Initial commit: Health Vault MVP"
    ```
3.  **Push to GitHub:**
    ```bash
    git remote add origin https://github.com/YOUR_USERNAME/health-vault-carecloud.git
    git branch -M main
    git push -u origin main
    ```

## 3. Invite Teammates
1.  In your GitHub repository, go to **Settings > Collaborators**.
2.  Click **Add people** and enter your teammates' GitHub usernames or emails.

## 4. Teammate Setup
Once invited, your teammates can:
1.  Clone the repository: `git clone https://github.com/YOUR_USERNAME/health-vault-carecloud.git`
2.  Install dependencies: `npm install`
3.  Create their own `.env` file with their `GEMINI_API_KEY`.
4.  Run the development server: `npm run dev`

## 5. Working Together
*   **Branches:** Use branches for new features (e.g., `git checkout -b feature-new-ui`).
*   **Pull Requests:** Submit Pull Requests (PRs) to merge changes into the main branch.
*   **Communication:** Use GitHub Issues or a team chat to track progress.
