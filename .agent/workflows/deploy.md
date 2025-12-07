---
description: Deploy Project to Vercel
---

# How to Deploy to Vercel (Easiest Method)

The simplest way to publish your project for others to access is using **Vercel**. It is free, fast, and works perfectly with React/Vite.

### Option 1: Using the Command Line (Recommended)
This method is the fastest if you are comfortable with the terminal.

1.  **Install Vercel CLI** (if not installed):
    ```bash
    npm i -g vercel
    ```

2.  **Login to Vercel**:
    ```bash
    npx vercel login
    ```
    *   Select "Continue with GitHub" or your preferred method.
    *   It will open a browser window to authenticate.

3.  **Deploy**:
    Run the following command in your project root:
    // turbo
    ```bash
    npx vercel
    ```
    *   **Set up and deploy?** [Y]
    *   **Which scope?** [Select your account]
    *   **Link to existing project?** [N]
    *   **Project Name?** [Press Enter for default]
    *   **In which directory is your code located?** [Press Enter for `./`]
    *   **Want to modify these settings?** [N]

    🎉 **Done!** It will give you a `Production` URL (e.g., `https://soulpet.vercel.app`) that you can share with anyone.

### Option 2: Drag and Drop (No Code)
If you prefer a graphical interface:

1.  Run `npm run build` in your terminal. This creates a `dist` folder.
2.  Go to [Netlify Drop](https://app.netlify.com/drop).
3.  Drag and drop the `dist` folder onto the page.
4.  It will instantly publish a live URL.

---
**Note:** Your project built successfully locally, so it is ready to deploy!
