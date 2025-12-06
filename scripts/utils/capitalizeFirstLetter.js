function capitalizeFirstLetter(text) {
   return text.trim().toLowerCase().charAt(0).toUpperCase() + text.trim().slice(1).toLowerCase();
 }
 
 module.exports = capitalizeFirstLetter;
 