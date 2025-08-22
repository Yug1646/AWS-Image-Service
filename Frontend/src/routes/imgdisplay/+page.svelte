<script>
  const shareButtons = document.querySelectorAll(".btn");

  shareButtons.forEach((button) => {
    button.addEventListener("click", async () => {
      const urlToShare = button.dataset.shareUrl;
      const itemName = button
        .closest(".item-card")
        .querySelector(".item-name").textContent;
      const shareData = {
        title: itemName,
        text: `Check out this ${itemName}!`,
        url: urlToShare,
      };

      try {
        if (navigator.share) {
          await navigator.share(shareData);
          console.log("Content shared successfully");
        } else {
          // Fallback for browsers that do not support the Web Share API
          alert(
            `Web Share API not supported. Please copy this link: ${urlToShare}`
          );
          // You could also copy the link to the clipboard here using navigator.clipboard.writeText
        }
      } catch (error) {
        console.error("Error sharing:", error);
      }
    });
  });
</script>

<main>
  <div class="card-collector">
    <div class="item-card">
      <div class="item-img">
        <!-- <img
          src="https://images.unsplash.com/photo-1590509633859-9ce797f1f9f2?q=80&w=1780&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
          alt="Vintage camera" /> -->
      </div>
      <div class="item-details">
        <p class="item-name">Vintage Camera</p>
        <p class="item-price">$120</p>
        <button class="btn">Share</button>
      </div>
    </div>

    <div class="item-card">
      <div class="item-img">
        <!-- <img
          src="https://images.unsplash.com/photo-1558223690-b997e376a953?q=80&w=1780&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
          alt="Headphones" /> -->
      </div>
      <div class="item-details">
        <p class="item-name">Headphones</p>
        <p class="item-price">$85</p>
        <button class="btn">Share</button>
      </div>
    </div>

    <div class="item-card">
      <div class="item-img">
        <!-- <img
          src="https://images.unsplash.com/photo-1592813589626-d36c4b92b604?q=80&w=1780&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
          alt="Coffee mug" /> -->
      </div>
      <div class="item-details">
        <p class="item-name">Coffee Mug</p>
        <p class="item-price">$15</p>
        <button class="btn">Share</button>
      </div>
    </div>
  </div>
</main>

<style>
  /* ---------- GLOBAL STYLE ---------- */

  :root {
    /* COLORS */
    --btn-color: #000;
    --btn-text-color: #fff;
    --card-bg-color: #ffffff;
    --card-border-color: #e0e0e0;
    --text-color: #333333;
    --primary-font: "Segoe UI", Tahoma, Geneva, Verdana, sans-serif;
  }

  * {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
  }

  /* body {
      font-family: var(--primary-font);
      background-color: #f4f4f9;
      padding: 2rem;
    } */

  /* ---------- ITEM CARD ---------- */
  .card-collector {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
    gap: 1.5rem;
    justify-content: center;
  }

  .item-card {
    background-color: var(--card-bg-color);
    border: 1px solid var(--card-border-color);
    border-radius: 12px;
    overflow: hidden;
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.08);
    transition:
      transform 0.3s ease,
      box-shadow 0.3s ease;
    display: flex;
    flex-direction: column;
  }

  .item-card:hover {
    transform: translateY(-5px);
    box-shadow: 0 8px 20px rgba(0, 0, 0, 0.12);
  }

  .item-img {
    height: 200px;
    overflow: hidden;
  }

  .item-img img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    transition: transform 0.3s ease;
  }

  .item-card:hover .item-img img {
    transform: scale(1.05);
  }

  .item-details {
    padding: 1rem;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    align-items: flex-start;
    flex-grow: 1;
  }

  .item-name {
    font-size: 1.3rem;
    font-weight: 600;
    color: var(--text-color);
    margin-bottom: 0.5rem;
  }

  .item-price {
    font-size: 1rem;
    font-weight: 400;
    color: #666;
    margin-bottom: 1rem;
  }

  /* ---------- COMPONENTS ---------- */
  .btn {
    background-color: var(--btn-color);
    color: var(--btn-text-color);
    border: none;
    border-radius: 8px;
    font-size: 0.9rem;
    font-weight: 500;
    padding: 10px 18px;
    cursor: pointer;
    transition:
      background-color 0.3s ease,
      transform 0.1s ease;
    align-self: flex-end;
  }

  .btn:hover {
    background-color: #333333;
  }

  .btn:active {
    transform: scale(0.98);
  }
</style>
