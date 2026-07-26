import os


def delete_migrations(base_path):
    # In folders ke andar script scan nahi karega (jaise virtual env)
    ignore_dirs = {"venv", "env", ".venv", "__pycache__", ".git", "node_modules"}

    print("Migration files delete hona start ho rahi hain...\n")
    deleted_count = 0

    for root, dirs, files in os.walk(base_path):
        # Ignore directories ko scan list se nikal do
        dirs[:] = [d for d in dirs if d not in ignore_dirs]

        # Agar current folder ka naam 'migrations' hai
        if os.path.basename(root) == "migrations":
            for file in files:
                # .py files delete karo (lekin __init__.py ko chhod kar)
                if file.endswith(".py") and file != "__init__.py":
                    file_path = os.path.join(root, file)
                    os.remove(file_path)
                    print(f"Deleted: {file_path}")
                    deleted_count += 1

                # Agar koi compiled .pyc file hai to use bhi delete kar do
                elif file.endswith(".pyc"):
                    file_path = os.path.join(root, file)
                    os.remove(file_path)
                    print(f"Deleted (Cache): {file_path}")
                    deleted_count += 1

    print(f"\nDone! Total {deleted_count} files delete ki gayi.")


if __name__ == "__main__":
    # Script jis folder me run ho raha hai wahi base directory ban jayegi
    project_root = os.getcwd()
    delete_migrations(project_root)
