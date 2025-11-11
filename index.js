const apiUrl = "https://newsapi.org/v2/everything?q=bitcoin&apiKey=a9e79f521b154e3192bc02f244667380"

const newsContainer = document.getElementById('newsContainer')

function createNews(articles) {
    articles.forEach(article => {
        const title = document.createElement('h2')
        title.className = 'title'
        title.textContent = article.title

        const description = document.createElement('p')
        description.className = 'description'
        description.textContent = article.description

        const author = document.createElement('p')
        author.className = 'author'
        author.textContent = 'Author: ' + article.author

        const url = document.createElement('a')
        url.className = 'url'
        url.href = article.url
        url.textContent = 'Article link'

        const resDate = new Date(article.publishedAt)
        const date = document.createElement('p')
        date.className = 'date'
        date.textContent = resDate.toLocaleString();

        const img = document.createElement('img')
        img.className = 'image'
        img.src = article.urlToImage

        // Creacion de los contenedores e inyeccion de contenido
        const div1 = document.createElement('div')
        div1.className = 'div1'
        const div2 = document.createElement('div')
        div2.className = 'div2'
        const mainDiv = document.createElement('div')
        mainDiv.className = 'mainDiv'

        div1.appendChild(title)
        div1.appendChild(description)
        div1.appendChild(author)
        div1.appendChild(url)
        div1.appendChild(date)

        div2.appendChild(img)

        mainDiv.appendChild(div1)
        mainDiv.appendChild(div2)

        newsContainer.appendChild(mainDiv)
    })
}

async function noticias() {
    try {
        const call = await fetch(apiUrl, {
            method: 'GET'
        })
        const data = await call.json()
        console.log(data)
        createNews(data.articles)

    } catch (error) {
        console.log(error)
    }
}

noticias();
