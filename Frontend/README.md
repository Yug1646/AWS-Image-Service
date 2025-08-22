<!-- PREVIOUS CODE VERSION -->
const btnSubmit = async (e) => {
    e.preventDefault();
    const imageInput = document.getElementById("item-img");
    const file = imageInput.files[0];
    console.log(file);

    // GET SECURE URL
    const response = await fetch("http://localhost:8080/s3Url");
    console.log(response);
    let data = await response.json();
    console.log(data);
    // PUTTING IMAGE TO S3 Bucket
    let imageresponse = await fetch(data.url, {
      method: "PUT",
      headers: {
        "Content-Type": "multipart/form-data",
      },
      body: file,
    });
    console.log(imageresponse);
    // const imageUrl = .split("?")[0];
    // console.log(imageUrl);

    const img = document.createElement("img");
    img.src = await imageresponse.json().url;
    document.body.appendChild(img);
  };