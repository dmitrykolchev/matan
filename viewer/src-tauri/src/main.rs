// release builds run without a console window on Windows
#![cfg_attr(not(debug_assertions), windows_subsystem = "windows")]

fn main() {
    matan_viewer_lib::run()
}
