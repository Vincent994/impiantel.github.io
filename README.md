# Sito Web Elettricista Professionista

## Descrizione
Sito web statico professionale per elettricista con supporto per tema chiaro e scuro.

## Caratteristiche
- Design pulito e professionale
- Tema dark/light con switch automatico
- Responsive design per tutti i dispositivi
- Sezioni: Home, Servizi, Chi Siamo, Contatti
- Form di contatto
- Smooth scroll navigation
- Animazioni sottili e moderne

## File Inclusi
- `index.html` - Struttura HTML del sito
- `styles.css` - Stili CSS con variabili per i temi
- `script.js` - JavaScript per funzionalità interattive prova

## Come Utilizzare
1. Scarica tutti e tre i file nella stessa cartella
2. Apri `index.html` con un browser web
3. Il tema si adatta automaticamente alle preferenze di sistema
4. Usa il pulsante in alto a destra per cambiare tema manualmente

## Personalizzazione
### Modificare i contenuti:
- Apri `index.html` e modifica i testi
- Cambia logo, numeri di telefono, email, indirizzo

### Modificare i colori:
- Apri `styles.css`
- Modifica le variabili CSS in `:root` (tema light) e `[data-theme="dark"]` (tema dark)
- Es: `--accent-color: #0066cc;` per il colore principale

### Aggiungere servizi:
- Copia una `<div class="service-card">` e modificala

## Browser Supportati
- Chrome, Firefox, Safari, Edge (versioni recenti)
- Supporto mobile completo

## Note
- Il form contatto è solo un esempio. Per funzionalità reali, integrare con backend o servizio email
- Tutte le preferenze del tema vengono salvate nel localStorage del browser
