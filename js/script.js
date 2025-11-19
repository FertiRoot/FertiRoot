//Dynamic Title component
const titles = [
    " FertiRoot: Get ur fertilizers in easy",
    " FertiRoot: buy ur products easy",
    " FertiRoot: grow by FertiRoot"
 
 ]//array of diff titles
 let index = 0;
 setInterval(() => {
    document.title = titles[index];
    index = (index + 1) % titles.length;
 }, 2000);
 
 
 //#PRELOADER
 const preloader = document.querySelector(".preloader");
 window.addEventListener("load", () => {
    setTimeout(()=>{
        preloader.classList.add("remove");
    }, 1000);
 })
 
 
 const menuBtn = document.querySelector(".menu-btn");
 const closeBtn = document.querySelector(".close-btn");
 const sidebar = document.querySelector(".sidebar");
 
 
 menuBtn.addEventListener("click", () => {
    sidebar.style.display = "flex";
 })
 closeBtn.addEventListener("click", () => {
    sidebar.style.display = "none";
 })
 // slider component
 const slider= document.querySelector("#slider");
 const cards =[
   {
      title:"card one",
      discription: " this is a sample discription",
      image:"https://img.freepik.com/premium-photo/farmer-hold-fertilizers-his-hands-with-wheat-field-background-plants-care-feeding-concept_571379-3168.jpg?ga=GA1.1.1601065450.1746627796&semt=ais_hybrid&w=740"
   },
   {
      title:"card one",
      discription: " this is a sample discription",
      image:"https://img.freepik.com/premium-photo/farmer-hold-fertilizers-his-hands-with-wheat-field-background-plants-care-feeding-concept_571379-3168.jpg?ga=GA1.1.1601065450.1746627796&semt=ais_hybrid&w=740"
   },
   {
      title:"card one",
      discription: " this is a sample discription",
      image:"https://img.freepik.com/premium-photo/farmer-hold-fertilizers-his-hands-with-wheat-field-background-plants-care-feeding-concept_571379-3168.jpg?ga=GA1.1.1601065450.1746627796&semt=ais_hybrid&w=740"
   },
   {
      title:"card one",
      discription: " this is a sample discription",
      image:"https://img.freepik.com/premium-photo/farmer-hold-fertilizers-his-hands-with-wheat-field-background-plants-care-feeding-concept_571379-3168.jpg?ga=GA1.1.1601065450.1746627796&semt=ais_hybrid&w=740"
   },
   {
      title:"card one",
      discription: " this is a sample discription",
      image:"https://img.freepik.com/premium-photo/farmer-hold-fertilizers-his-hands-with-wheat-field-background-plants-care-feeding-concept_571379-3168.jpg?ga=GA1.1.1601065450.1746627796&semt=ais_hybrid&w=740"
   },
   {
      title:"card one",
      discription: " this is a sample discription",
      image:"https://img.freepik.com/premium-photo/farmer-hold-fertilizers-his-hands-with-wheat-field-background-plants-care-feeding-concept_571379-3168.jpg?ga=GA1.1.1601065450.1746627796&semt=ais_hybrid&w=740"
   },
   {
      title:"card one",
      discription: " this is a sample discription",
      image:"https://img.freepik.com/premium-photo/farmer-hold-fertilizers-his-hands-with-wheat-field-background-plants-care-feeding-concept_571379-3168.jpg?ga=GA1.1.1601065450.1746627796&semt=ais_hybrid&w=740"
   },
   {
      title:"card one",
      discription: " this is a sample discription",
      image:"https://img.freepik.com/premium-photo/farmer-hold-fertilizers-his-hands-with-wheat-field-background-plants-care-feeding-concept_571379-3168.jpg?ga=GA1.1.1601065450.1746627796&semt=ais_hybrid&w=740"
   },
   {
      title:"card one",
      discription: " this is a sample discription",
      image:"https://img.freepik.com/premium-photo/farmer-hold-fertilizers-his-hands-with-wheat-field-background-plants-care-feeding-concept_571379-3168.jpg?ga=GA1.1.1601065450.1746627796&semt=ais_hybrid&w=740"
   },
 ];
 cards.forEach((card) => {
   const slide = document.createElement("div");
   slide.className = "slide";
   slide.innerHTML = `
   <img src="${card.image}" alt="${card.title}"/>
   <h2>${card.title}</h2>
   <p>${card.description}</p>`;
   slider.appendChild(slide);
} )
 
let current = 0;
function showSlide