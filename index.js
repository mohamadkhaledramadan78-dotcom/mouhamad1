fetch("https://countries.dev/countries")
  .then(response => response.json())
  .then(json => {
    json.forEach(countries => {

        let name=document.createElement("button");
        name.innerHTML=countries.name;
        document.body.appendChild(name);


        let img=document.createElement("img");
        img.src=countries.flags.png;
        document.body.appendChild(img);

        let population=document.createElement("div");
        population.innerHTML=countries.population;
        document.body.appendChild(population);
        
         console.log(countries);
        


    });
  })            