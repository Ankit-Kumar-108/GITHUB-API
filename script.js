const Profile = document.getElementById('profile')
const Enter = document.getElementById('enter')
const Git = document.getElementById('git')
const Submit = document.getElementById('submit')
const Details = document.getElementById('details')
const Name = document.getElementById('name')
const Username = document.getElementById('username')
const Bio = document.getElementById('bio')
const LoCation = document.getElementById('location')
const Email = document.getElementById('e-mail')
const Repo = document.getElementById('repo')
const Followers = document.getElementById('followers')
const Created = document.getElementById('created')
const Reset = document.getElementById('reset')


Reset.addEventListener('click', () => {
    location.reload()
})

Git.addEventListener('keydown', (hit)=>{
    if (hit.key ==="Enter") {
        
        Submit.click()
    }
})

Details.style.display = "none"
Enter.style.display = "flex"

Submit.addEventListener('click', () => {
    if (!Git.value) {

        console.log("ENTER VALID INPUT")
    } else {
        const requestURL = `https://api.github.com/users/${Git.value.trim()}`

        const apiData = new XMLHttpRequest()

        apiData.open('GET', requestURL)

        apiData.onreadystatechange = () => {
            console.log(apiData.readyState)
            console.log(apiData.status)
            if (apiData.readyState === 4) {
                if (apiData.status === 200) {
                    Enter.style.display = "none"
                    Details.style.display = "flex";

                    // console.log(apiData.responseText)
                    const Data = JSON.parse(apiData.responseText)
                    console.log(Data.public_repos)

                    // for profile picture

                    const profilePic = document.createElement('img')
                    profilePic.src = Data.avatar_url
                    Profile.innerHTML = ""
                    Profile.appendChild(profilePic)

                    const UserName = document.createElement('b')
                    UserName.textContent = Data.login
                    Username.innerHTML = "<p>UserName&nbsp;</P>"
                    Username.appendChild(UserName)


                    const About = document.createElement('b')
                    About.textContent = Data.bio
                    Bio.innerHTML = "<p>BIO</p>&nbsp;"
                    Bio.appendChild(About)


                    const GeoLocation = document.createElement('b')
                    GeoLocation.textContent = Data.location
                    LoCation.innerHTML = "<p>LOCATION</p>&nbsp;"
                    LoCation.appendChild(GeoLocation)


                    const EMail = document.createElement('b')
                    EMail.textContent = Data.updated_at
                    Email.innerHTML = "<p>LAST UPDATED</p>&nbsp;"
                    Email.appendChild(EMail)


                    const Repor = document.createElement('b')
                    Repor.textContent = Data.public_repos
                    Repo.innerHTML = "<p>REPOS:</p>&nbsp;"
                    Repo.appendChild(Repor)


                    const Follower = document.createElement('b')
                    Follower.textContent = Data.followers
                    Followers.innerHTML = "<p>FOLLOWERS:</p>&nbsp;"
                    Followers.appendChild(Follower)

 
                    const CreatedAt = document.createElement('b')
                    CreatedAt.textContent = Data.created_at
                    Created.innerHTML = "<p>CREATED AT</p>&nbsp;"
                    Created.appendChild(CreatedAt)


                    const NAME = document.createElement('b')
                    NAME.textContent = Data.name
                    Name.innerHTML = "<p>NAME</p>&nbsp;"
                    Name.appendChild(NAME)


                }
            }
        }

        apiData.send()
    }
    Git.value = ""
})