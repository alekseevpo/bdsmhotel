<template>
  <footer class="bg-bdsm-dark/95 backdrop-blur-md border-t border-bdsm-gold/30">
    <div class="max-w-7xl mx-auto px-4 py-16">
      <div class="grid md:grid-cols-4 gap-8">
        <!-- Brand -->
        <div class="md:col-span-2">
          <div class="flex items-center space-x-2 mb-4">
            <div class="w-10 h-10 bg-bdsm-gold rounded-full flex items-center justify-center">
              <span class="text-bdsm-dark font-elegant font-bold text-lg">B</span>
            </div>
            <span class="text-bdsm-gold font-elegant font-bold text-xl">Luxury BDSM</span>
          </div>
          <p class="text-gray-400 text-sm mb-6 max-w-md">
            Your ultimate destination for luxury, privacy, and unforgettable experiences. Where
            fantasies become reality in the most elegant and discreet setting.
          </p>
          <div class="flex space-x-3 md:space-x-4">
            <!-- WhatsApp Icon -->
            <a
              href="https://wa.me/447418319369?text=Hi! I'm interested in your luxury BDSM hotel. Can you tell me more?"
              target="_blank"
              rel="noopener noreferrer"
              class="relative group p-2 bg-bdsm-gold/10 hover:bg-green-500/20 rounded-lg transition-all duration-300 transform hover:scale-105"
              title="Contact us on WhatsApp"
            >
              <svg class="w-6 h-6 md:w-5 md:h-5 text-bdsm-gold group-hover:text-green-500 transition-colors duration-300" fill="currentColor" viewBox="0 0 24 24">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893A11.821 11.821 0 0020.885 3.488"/>
              </svg>
              <!-- Animated pulse for mobile -->
              <div class="absolute -top-1 -right-1 w-3 h-3 bg-green-500 rounded-full animate-pulse md:hidden"></div>
            </a>

            <!-- Telegram Icon -->
            <a
              href="https://t.me/luxurybdsmhotel"
              target="_blank"
              rel="noopener noreferrer"
              class="relative group p-2 bg-bdsm-gold/10 hover:bg-blue-500/20 rounded-lg transition-all duration-300 transform hover:scale-105"
              title="Contact us on Telegram"
            >
              <svg class="w-6 h-6 md:w-5 md:h-5 text-bdsm-gold group-hover:text-blue-500 transition-colors duration-300" fill="currentColor" viewBox="0 0 24 24">
                <path d="M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z"/>
              </svg>
              <!-- Animated pulse for mobile -->
              <div class="absolute -top-1 -right-1 w-3 h-3 bg-blue-500 rounded-full animate-pulse md:hidden"></div>
            </a>
          </div>
        </div>

        <!-- Quick Links -->
        <div>
          <h3 class="text-base font-semibold text-bdsm-gold mb-4">Quick Links</h3>
          <ul class="space-y-2">
            <li>
              <router-link
                to="/"
                class="text-gray-400 text-sm hover:text-bdsm-gold transition-colors duration-300"
              >
                Home
              </router-link>
            </li>
            <li>
              <router-link
                to="/rooms"
                class="text-gray-400 text-sm hover:text-bdsm-gold transition-colors duration-300"
              >
                Rooms
              </router-link>
            </li>
            <li>
              <router-link
                to="/certificates"
                class="text-gray-400 text-sm hover:text-bdsm-gold transition-colors duration-300"
              >
                Gifts
              </router-link>
            </li>
            <li>
              <router-link
                to="/about"
                class="text-gray-400 text-sm hover:text-bdsm-gold transition-colors duration-300"
              >
                About Us
              </router-link>
            </li>
            <li>
              <router-link
                to="/contact"
                class="text-gray-400 text-sm hover:text-bdsm-gold transition-colors duration-300"
              >
                Contact
              </router-link>
            </li>
            <li>
              <router-link
                to="/privacy-terms"
                class="text-gray-400 text-sm hover:text-bdsm-gold transition-colors duration-300"
              >
                Privacy & Terms
              </router-link>
            </li>
          </ul>
        </div>

        <!-- Contact Info -->
        <div>
          <h3 class="text-base font-semibold text-bdsm-gold mb-4">Contact</h3>
          <div class="space-y-2 text-gray-400 text-sm">
            <p>Calle de Arturo Soria 123, 28043</p>
            <p>Madrid, España</p>
            <p class="mt-4">+44 741 831 9369</p>
            <p>
              <a
                href="https://wa.me/447418319369"
                target="_blank"
                rel="noopener noreferrer"
                class="text-green-500 hover:text-green-400 underline underline-offset-2"
                >WhatsApp</a
              >
            </p>
            <p>info@luxurybdsm.com</p>
          </div>
        </div>
      </div>

      <!-- Bottom Bar -->
      <div class="border-t border-bdsm-gold/30 mt-12 pt-8">
        <div class="flex flex-col md:flex-row justify-between items-center">
          <p class="text-gray-400 text-xs">© 2024 Luxury BDSM Hotel. All rights reserved.</p>
          <div class="flex space-x-6 mt-4 md:mt-0">
            <!-- Privacy & Terms -->
            <router-link
              to="/privacy-terms"
              class="group relative p-2 md:p-1 bg-gray-400/10 hover:bg-bdsm-gold/20 rounded-lg md:rounded-none md:bg-transparent transition-all duration-300 flex items-center"
              title="Privacy & Terms"
            >
              <!-- Mobile: Enhanced Icon -->
              <svg class="w-5 h-5 md:w-4 md:h-4 text-gray-400 group-hover:text-bdsm-gold transition-colors duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  stroke-width="1.5"
                  d="M16.5 10.5V6.75a4.5 4.5 0 10-9 0v3.75m-.75 11.25h10.5a2.25 2.25 0 002.25-2.25v-6.75a2.25 2.25 0 00-2.25-2.25H6.75a2.25 2.25 0 00-2.25 2.25v6.75a2.25 2.25 0 002.25 2.25z"
                />
              </svg>
              <!-- Desktop: Text -->
              <span class="hidden md:inline text-gray-400 group-hover:text-bdsm-gold text-xs transition-colors duration-300">Privacy & Terms</span>
              <!-- Mobile indicator -->
              <div class="absolute -top-1 -right-1 w-2 h-2 bg-bdsm-gold/60 rounded-full md:hidden group-hover:animate-pulse"></div>
            </router-link>
            <router-link
              to="/admin/login"
              class="group relative p-2 md:p-1 bg-gray-400/10 hover:bg-bdsm-gold/20 rounded-lg md:rounded-none md:bg-transparent transition-all duration-300 border-l border-gray-600 pl-6 md:pl-6 flex items-center space-x-1"
            >
              <svg class="w-4 h-4 md:w-3 md:h-3 text-gray-400 group-hover:text-bdsm-gold transition-colors duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  stroke-width="1.5"
                  d="M9.594 3.94c.09-.542.56-.94 1.11-.94h2.593c.55 0 1.02.398 1.11.94l.213 1.281c.063.374.313.686.645.87.074.04.147.083.22.127.324.196.72.257 1.075.124l1.217-.456a1.125 1.125 0 011.37.49l1.296 2.247a1.125 1.125 0 01-.26 1.431l-1.003.827c-.293.24-.438.613-.431.992a6.759 6.759 0 010 .255c-.007.378.138.75.43.99l1.005.828c.424.35.534.954.26 1.43l-1.298 2.247a1.125 1.125 0 01-1.369.491l-1.217-.456c-.355-.133-.75-.072-1.076.124a6.57 6.57 0 01-.22.128c-.331.183-.581.495-.644.869l-.213 1.28c-.09.543-.56.941-1.11.941h-2.594c-.55 0-1.02-.398-1.11-.94l-.213-1.281c-.062-.374-.312-.686-.644-.87a6.52 6.52 0 01-.22-.127c-.325-.196-.72-.257-1.076-.124l-1.217.456a1.125 1.125 0 01-1.369-.49l-1.297-2.247a1.125 1.125 0 01.26-1.431l1.004-.827c.292-.24.437-.613.43-.992a6.932 6.932 0 010-.255c.007-.378-.138-.75-.43-.99l-1.004-.828a1.125 1.125 0 01-.26-1.43l1.297-2.247a1.125 1.125 0 011.37-.491l1.216.456c.356.133.751.072 1.076-.124.072-.044.146-.087.22-.128.332-.183.582-.495.644-.869l.214-1.281z"
                ></path>
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  stroke-width="1.5"
                  d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
                ></path>
              </svg>
              <span class="text-gray-400 group-hover:text-bdsm-gold text-xs transition-colors duration-300">Admin</span>
              <!-- Mobile indicator -->
              <div class="absolute -top-1 -right-1 w-2 h-2 bg-red-500/60 rounded-full md:hidden group-hover:animate-pulse"></div>
            </router-link>
          </div>
        </div>
      </div>
    </div>
  </footer>
</template>

<script>
export default {
  name: 'SiteFooter',
}
</script>
