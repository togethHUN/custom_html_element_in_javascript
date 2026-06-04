# Custom HTML elements in JavaScript.
Egy saját html elem készítése javascript-ben.

```javascript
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
```