// Learn more about Tauri commands at https://tauri.app/develop/calling-rust/
use std::path::Path;
#[cfg(not(target_os = "windows"))]
use std::process::Command;
use tauri_plugin_opener::OpenerExt;

#[tauri::command]
fn greet(name: &str) -> String {
    format!("Hello, {}! You've been greeted from Rust!", name)
}

// ✅ NEW: Launch game command
#[tauri::command]
fn launch_game(app: tauri::AppHandle, path: String) -> Result<(), String> {
    let executable = Path::new(&path);

    if !executable.exists() {
        return Err(format!("Executable not found: {}", path));
    }

    #[cfg(target_os = "windows")]
    {
        return app
            .opener()
            .open_path(&path, None::<&str>)
            .map_err(|error| format!("Failed to launch {}: {}", path, error));
    }

    #[cfg(not(target_os = "windows"))]
    let working_dir = executable
        .parent()
        .ok_or_else(|| format!("Could not resolve parent folder for: {}", path))?;

    #[cfg(not(target_os = "windows"))]
    Command::new(executable)
        .current_dir(working_dir)
        .spawn()
        .map(|_| ())
        .map_err(|error| format!("Failed to launch {}: {}", path, error))
}

#[cfg_attr(mobile, tauri::mobile_entry_point)]
pub fn run() {
    tauri::Builder::default()
        .plugin(tauri_plugin_opener::init())
        // ✅ ADD launch_game here (IMPORTANT)
        .invoke_handler(tauri::generate_handler![greet, launch_game])
        .run(tauri::generate_context!())
        .expect("error while running tauri application");
}
