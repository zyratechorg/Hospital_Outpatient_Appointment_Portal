$files = @("index.html", "home2.html", "doctors.html", "departments.html", "contact.html", "about.html", "login.html", "signup.html", "dashboard.html")

foreach ($f in $files) {
    if (Test-Path $f) {
        $content = [System.IO.File]::ReadAllText("$PWD\$f")
        $content = $content.Replace('class="hidden lg:hidden bg-white dark:bg-[#17222E] border-b border-gray-100 dark:border-gray-800 transition-all duration-300"', 'class="hidden lg:hidden absolute top-full left-0 w-full bg-white dark:bg-[#17222E] border-b border-gray-100 dark:border-gray-800 transition-all duration-300 shadow-xl z-50"')
        $content = $content.Replace('class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-4 gap-12 mb-12"', 'class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12 mb-12"')
        [System.IO.File]::WriteAllText("$PWD\$f", $content)
        Write-Output "Updated $f"
    }
}
