export function createSkeletonCard(type='restaurant'){
  if(type==='restaurant'){
    return `
      <article class="restaurant-card skeleton">
        <div class="s-img"></div>
        <div class="s-lines">
          <div class="s-line short"></div>
          <div class="s-line long"></div>
        </div>
      </article>
    `;
  }
  return `
    <article class="menu-item skeleton">
      <div class="s-img small"></div>
      <div class="s-lines">
        <div class="s-line short"></div>
        <div class="s-line medium"></div>
      </div>
    </article>
  `;
}

export function showLoading(targetEl, count = 3, type='restaurant'){
  if(!targetEl) return;
  targetEl.innerHTML = Array.from({length:count}).map(()=>createSkeletonCard(type)).join('');
}
