const countries = [
{name:"Portugal", img:"https://picsum.photos/seed/pt/400/300"},
{name:"Brasil", img:"https://picsum.photos/seed/br/400/300"},
{name:"São Tomé e Príncipe", img:"https://picsum.photos/seed/stp/400/300"},
{name:"Japão", img:"https://picsum.photos/seed/jp/400/300"},
{name:"EUA", img:"https://picsum.photos/seed/us/400/300"},
{name:"França", img:"https://picsum.photos/seed/fr/400/300"},
{name:"Itália", img:"https://picsum.photos/seed/it/400/300"},
{name:"Espanha", img:"https://picsum.photos/seed/es/400/300"},
{name:"Alemanha", img:"https://picsum.photos/seed/de/400/300"},
{name:"Reino Unido", img:"https://picsum.photos/seed/uk/400/300"}
]

// completar até 30 automaticamente
while(countries.length < 30){
countries.push({
name:"Country " + countries.length,
img:"https://picsum.photos/seed/" + countries.length + "/400/300"
})
}

const container = document.getElementById("countries")

countries.forEach(c=>{
container.innerHTML += `
<div class="card" onclick="openCountry('${c.name}')">
<img src="${c.img}">
<h3>${c.name}</h3>
</div>
`
})

function openCountry(name){
localStorage.setItem("country",name)
window.location.href="country.html"
}
