<script>
  let file;
  let errorMessage = "";
  let uploadedUrl = "";
  let category = ""; // 🔑 new category state

  const handleUpload = (e) => {
    const selectedFile = e.target.files[0];
    if (!selectedFile) return;

    const allowedTypes = ["image/jpeg", "image/jpg", "image/png"];
    if (!allowedTypes.includes(selectedFile.type)) {
      errorMessage = "Only JPG, JPEG, and PNG files are allowed.";
      file = null;
    } else {
      errorMessage = "";
      file = selectedFile;
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!file || !category) {
      errorMessage = "Please select a category and a valid image.";
      return;
    }

    try {
      const res = await fetch(
        `http://localhost:8080/get-presigned-url?fileName=${file.name}&contentType=${file.type}`
      );
      const data = await res.json();

      const upload = await fetch(data.url, {
        method: "PUT",
        headers: { "Content-Type": file.type },
        body: file,
      });

      if (upload.ok) {
        uploadedUrl = data.url.split("?")[0];
        console.log("Uploaded:", uploadedUrl, "Category:", category);
      } else {
        console.error("Upload failed:", upload.statusText);
      }
    } catch (err) {
      console.error("Error uploading:", err);
    }
  };
</script>

<main>
  <div class="main-container">
    <form id="imageForm" class="form-container" on:submit={handleSubmit}>
      <div class="img-uploader">
        <h2 class="form-title">Upload an Item</h2>

        <!-- Item name -->
        <!-- <input class="item-name" type="text" placeholder="Enter Item Name" /> -->

        <!-- Category dropdown -->
        <select class="category-select" bind:value={category}>
          <option value="" disabled selected>Select Category</option>
          <option value="electronics">Electronics</option>
          <option value="clothing">Clothing</option>
          <option value="books">Books</option>
          <option value="furniture">Furniture</option>
          <option value="others">Others</option>
        </select>

        <!-- File upload -->
        <input
          class="file-upload-label"
          type="file"
          accept=".jpg,.jpeg,.png"
          on:change={handleUpload}
        />
        {#if errorMessage}<p style="color:red;">{errorMessage}</p>{/if}

        <!-- Submit -->
        <button class="btn" type="submit">Upload</button>

        <!-- Uploaded link -->
        {#if uploadedUrl}
          <p>Uploaded</p>
          <!-- : <a href={uploadedUrl} target="_blank">{uploadedUrl}</a> -->
        {/if}
      </div>
    </form>
  </div>
</main>

<style>
  .main-container {
    font-family: Arial, sans-serif;
    background: #f4f6f9;
    display: flex;
    justify-content: center;
    align-items: center;
    min-height: 100vh;
    margin: 0;
  }

  .form-container {
    background: #fff;
    padding: 2rem;
    border-radius: 12px;
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
    width: 350px;
    text-align: center;
  }

  .form-title {
    margin-bottom: 1rem;
    font-size: 1.5rem;
    color: #333;
  }

  /* .item-name,
  .file-upload-label {
    width: 100%;
    padding: 0.75rem;
    margin: 0.5rem 0;
    border: 1px solid #ccc;
    border-radius: 8px;
    outline: none;
    font-size: 1rem;
    transition: border 0.2s ease;
  }

  .item-name:focus,
  .file-upload-label:focus {
    border-color: #4a90e2;
  } */

  .btn {
    background: #4a90e2;
    color: #fff;
    border: none;
    padding: 0.75rem 1.5rem;
    border-radius: 8px;
    font-size: 1rem;
    cursor: pointer;
    margin-top: 1rem;
    transition: background 0.2s ease;
  }

  .btn:hover {
    background: #357abd;
  }

  p {
    font-size: 0.9rem;
    margin-top: 0.75rem;
  }

  p a {
    color: #4a90e2;
    text-decoration: none;
  }

  p a:hover {
    text-decoration: underline;
  }
  .category-select {
    width: 100%;
    padding: 0.75rem;
    margin: 0.5rem 0;
    border: 1px solid #ccc;
    border-radius: 8px;
    outline: none;
    font-size: 1rem;
    transition: border 0.2s ease;
  }

  .category-select:focus {
    border-color: #4a90e2;
  }
</style>
