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
            Your ultimate destination for luxury, privacy, and unforgettable experiences. 
            Where fantasies become reality in the most elegant and discreet setting.
          </p>
          <div class="flex space-x-4">
            <!-- WhatsApp Icon -->
            <a 
              href="https://wa.me/34611234567?text=Hi! I'm interested in your luxury BDSM hotel. Can you tell me more?" 
              target="_blank" 
              rel="noopener noreferrer"
              class="text-bdsm-gold hover:text-green-500 transition-colors duration-300"
              title="Contact us on WhatsApp"
            >
              <svg class="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893A11.821 11.821 0 0020.885 3.488"/>
              </svg>
            </a>
            
            <!-- Telegram Icon -->
            <a 
              href="https://t.me/luxurybdsmhotel" 
              target="_blank" 
              rel="noopener noreferrer"
              class="text-bdsm-gold hover:text-blue-500 transition-colors duration-300"
              title="Contact us on Telegram"
            >
              <svg class="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                <path d="M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z"/>
              </svg>
            </a>
          </div>
        </div>

        <!-- Quick Links -->
        <div>
          <h3 class="text-base font-semibold text-bdsm-gold mb-4">Quick Links</h3>
          <ul class="space-y-2">
            <li>
              <router-link to="/" class="text-gray-400 text-sm hover:text-bdsm-gold transition-colors duration-300">
                Home
              </router-link>
            </li>
            <li>
              <router-link to="/rooms" class="text-gray-400 text-sm hover:text-bdsm-gold transition-colors duration-300">
                Rooms
              </router-link>
            </li>
            <li>
              <router-link to="/certificates" class="text-gray-400 text-sm hover:text-bdsm-gold transition-colors duration-300">
                Certificates
              </router-link>
            </li>
            <li>
              <router-link to="/about" class="text-gray-400 text-sm hover:text-bdsm-gold transition-colors duration-300">
                About
              </router-link>
            </li>
            <li>
              <router-link to="/contact" class="text-gray-400 text-sm hover:text-bdsm-gold transition-colors duration-300">
                Contact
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
            <p class="mt-4">+34 611 234 567</p>
            <p>
              <a 
                href="https://wa.me/34611234567" 
                target="_blank" 
                rel="noopener noreferrer" 
                class="text-green-500 hover:text-green-400 underline underline-offset-2"
              >WhatsApp</a>
            </p>
            <p>info@luxurybdsm.com</p>
          </div>
        </div>
      </div>

      <!-- Bottom Bar -->
      <div class="border-t border-bdsm-gold/30 mt-12 pt-8">
        <div class="flex flex-col md:flex-row justify-between items-center">
          <p class="text-gray-400 text-xs">
            © 2024 Luxury BDSM Hotel. All rights reserved.
          </p>
          <div class="flex space-x-6 mt-4 md:mt-0">
            <router-link to="/privacy" class="text-gray-400 hover:text-bdsm-gold text-xs transition-colors duration-300">
              Privacy Policy
            </router-link>
            <router-link to="/terms" class="text-gray-400 hover:text-bdsm-gold text-xs transition-colors duration-300">
              Terms of Service
            </router-link>
            <router-link to="/cookies" class="text-gray-400 hover:text-bdsm-gold text-xs transition-colors duration-300">
              Cookie Policy
            </router-link>
            <router-link 
              to="/admin/login" 
              class="text-gray-400 hover:text-bdsm-gold text-xs transition-colors duration-300 border-l border-gray-600 pl-6 flex items-center space-x-1"
            >
              <svg class="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94 1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z"></path>
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"></path>
              </svg>
              <span>Admin</span>
            </router-link>
          </div>
        </div>
      </div>
    </div>
  </footer>
</template>

<script>
export default {
  name: 'Footer'
}
</script> 