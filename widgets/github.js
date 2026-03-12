async function loadGithub(){

const username = "Mufti-code"

const res = await fetch(
`https://api.github.com/users/${username}`
)

const data = await res.json()

document.getElementById("githubStats").innerHTML = `
<img src="${data.avatar_url}" width="60" style="border-radius:50%">
<br><br>
Repos: ${data.public_repos}
<br>
Followers: ${data.followers}
<br>
Following: ${data.following}
`

}

loadGithub()