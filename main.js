// OOP Approach for Church Website Components
        class MobileMenu {
            constructor(buttonId, menuId) {
                this.button = document.getElementById(buttonId);
                this.menu = document.getElementById(menuId);
                this.isOpen = false;
                
                this.button.addEventListener('click', () => this.toggle());
                
                // Add click handlers for mobile dropdowns
                const dropdownToggles = this.menu.querySelectorAll('.mobile-dropdown-toggle');
                dropdownToggles.forEach(toggle => {
                    toggle.addEventListener('click', () => {
                        const content = toggle.nextElementSibling;
                        const icon = toggle.querySelector('i');
                        
                        content.classList.toggle('hidden');
                        icon.classList.toggle('fa-chevron-down');
                        icon.classList.toggle('fa-chevron-up');
                    });
                });
            }
            
            toggle() {
                this.isOpen = !this.isOpen;
                this.menu.classList.toggle('hidden');
            }
        }

        class Carousel {
            constructor(containerId, items, interval = 5000) {
                this.container = document.querySelector(`.${containerId}`);
                this.items = this.container.querySelectorAll(items);
                this.interval = interval;
                this.currentIndex = 0;
                this.timer = null;
                
                this.init();
            }
            
            init() {
                // Show first item
                this.items[0].classList.add('active');
                
                // Start rotation
                this.start();
            }
            
            start() {
                this.timer = setInterval(() => this.next(), this.interval);
            }
            
            next() {
                // Hide current item
                this.items[this.currentIndex].classList.remove('active');
                
                // Move to next item
                this.currentIndex = (this.currentIndex + 1) % this.items.length;
                
                // Show next item
                this.items[this.currentIndex].classList.add('active');
            }
        }

        class DateTimeDisplay {
            constructor() {
                this.updateDateTime();
                setInterval(() => this.updateDateTime(), 1000); // Update every second
            }
            
            updateDateTime() {
                const now = new Date();
                const options = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
                
                document.getElementById('current-date').textContent = now.toLocaleDateString('en-US', options);
                document.getElementById('current-time').textContent = now.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', second: '2-digit' });
            }
        }

        class WeatherDisplay {
            constructor() {
                // In a real implementation, this would fetch from a weather API
                this.weatherData = {
                    temp: Math.floor(Math.random() * 20) + 60, // Random temp between 60-80
                    conditions: ['Sunny', 'Partly Cloudy', 'Cloudy', 'Rainy', 'Stormy'],
                    icons: ['fa-sun', 'fa-cloud-sun', 'fa-cloud', 'fa-cloud-rain', 'fa-bolt']
                };
                
                this.updateWeather();
                setInterval(() => this.updateWeather(), 3600000); // Update every hour
            }
            
            updateWeather() {
                const randomIndex = Math.floor(Math.random() * this.weatherData.conditions.length);
                const tempF = Math.floor(Math.random() * 20) + 60;
                const tempC = Math.round((tempF - 32) * 5 / 9);
                
                document.getElementById('weather-temp').textContent = `${tempF}°F / ${tempC}°C`;
                document.getElementById('weather-desc').textContent = this.weatherData.conditions[randomIndex];
                
                const iconElement = document.getElementById('weather-icon').querySelector('i');
                iconElement.className = `fas ${this.weatherData.icons[randomIndex]} text-xl`;
                
                // Set appropriate color based on weather
                const colors = ['text-yellow-400', 'text-gray-300', 'text-gray-400', 'text-blue-400', 'text-purple-400'];
                iconElement.className = `fas ${this.weatherData.icons[randomIndex]} ${colors[randomIndex]}`;
            }
        }

        //use api for NKJV Bible quotes
        // For simplicity, use a static array of quotes from a json
        class BibleQuotes {
            constructor() {
                this.quotes = [
                    {text: '"For God so loved the world that he gave his one and only Son, that whoever believes in him shall not perish but have eternal life."', reference: 'John 3:16'},
                    {text: '"Trust in the LORD with all your heart and lean not on your own understanding."', reference: 'Proverbs 3:5'},
                    {text: '"I can do all things through Christ who strengthens me."', reference: 'Philippians 4:13'},
                    {text: '"The LORD is my shepherd, I lack nothing."', reference: 'Psalm 23:1'},
                    {text: '"Be strong and courageous. Do not be afraid; do not be discouraged, for the LORD your God will be with you wherever you go."', reference: 'Joshua 1:9'}
                ];
                
                this.currentIndex = 0;
                this.displayQuote();
                setInterval(() => this.nextQuote(), 10000); // Rotate every 10 seconds
            }
            
            displayQuote() {
                const quoteElement = document.getElementById('bible-quote');
                quoteElement.style.opacity = 0;
                
                setTimeout(() => {
                    const quote = this.quotes[this.currentIndex];
                    quoteElement.textContent = `${quote.text} - ${quote.reference}`;
                    quoteElement.style.opacity = 1;
                }, 500);
            }
            
            nextQuote() {
                this.currentIndex = (this.currentIndex + 1) % this.quotes.length;
                this.displayQuote();
            }
        }

        class Dropdown {
    constructor(dropdownElement) {
        this.dropdown = dropdownElement;
        this.button = this.dropdown.querySelector('button');
        this.content = this.dropdown.querySelector('.dropdown-content');
        this.timeout = null;

        this.button.addEventListener('mouseenter', () => this.show());
        this.dropdown-content.addEventListener('mouseleave', () => this.hide());
    }

    show() {
        clearTimeout(this.timeout);
        this.content.classList.remove('hidden');
    }

    hide() {
        this.timeout = setTimeout(() => {
            this.content.classList.add('hidden');
        }, 200); // 200ms delay before hiding
    }
}

        // Initialize all components when DOM is loaded
        document.addEventListener('DOMContentLoaded', () => {
            new MobileMenu('mobile-menu-button', 'mobile-menu');
            new Carousel('carousel-container', '.carousel-item');
            new DateTimeDisplay();
            new Weather();
            new BibleQuotes();

            const dropdowns = document.querySelectorAll('.js-dropdown');
            dropdowns.forEach(dropdown => new Dropdown(dropdown));
        });