import * as bootstrap from 'bootstrap'
import 'bootstrap/dist/css/bootstrap.min.css'
import './style.css'
import './greetingCard.js'


class SajatGomb extends HTMLElement {
    
    connectedCallback() {
        this.innerHTML = `
            <button style="background: purple; color: white;">
                Mehet
            </button>
        `
    }
}

customElements.define('sajat-gomb', SajatGomb)