const fs = require('fs');
const path = require('path');

const files = [
  'index.html', 'home2.html', 'doctors.html', 
  'departments.html', 'contact.html', 'about.html', 
  'login.html', 'signup.html', 'dashboard.html'
];

const mobileMenuRegex = /class="hidden lg:hidden bg-white dark:bg-\[#17222E\] border-b border-gray-100 dark:border-gray-800 transition-all duration-300"/g;
const mobileMenuReplacement = 'class="hidden lg:hidden absolute top-full left-0 w-full bg-white dark:bg-[#17222E] border-b border-gray-100 dark:border-gray-800 transition-all duration-300 shadow-xl z-50"';

const footerRegex = /class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-4 gap-12 mb-12"/g;
const footerReplacement = 'class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12 mb-12"';

files.forEach(file => {
  const filePath = path.join(__dirname, file);
  if (fs.existsSync(filePath)) {
    let content = fs.readFileSync(filePath, 'utf8');
    
    content = content.replace(mobileMenuRegex, mobileMenuReplacement);
    content = content.replace(footerRegex, footerReplacement);
    
    fs.writeFileSync(filePath, content, 'utf8');
    console.log(`Updated ${file}`);
  }
});
