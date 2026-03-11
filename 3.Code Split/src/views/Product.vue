<template>
  <div class="product">
    <div class="page-header">
      <div>
        <div class="page-badge">Lazy-loaded route chunk</div>
        <h1>Products</h1>
        <p>This page was loaded as a separate JS chunk via Vue Router lazy loading.</p>
      </div>
      <div class="header-actions">
        <button @click="loadProductModal" class="btn btn-primary">+ Add Product</button>
        <router-link to="/" class="btn btn-secondary">← Home</router-link>
      </div>
    </div>

    <div class="product-grid">
      <div v-for="product in products" :key="product.id" class="product-card">
        <div class="product-image">
          <span class="product-emoji">📱</span>
        </div>
        <div class="product-info">
          <h3>{{ product.name }}</h3>
          <div class="product-price">{{ formatPrice(product.price) }}</div>
          <p class="product-description">{{ product.description }}</p>
          <button class="btn btn-outline">View details</button>
        </div>
      </div>
    </div>

    <ProductModal
      v-if="showModal"
      @close="closeProductModal"
      @add-product="addProduct"
    />
  </div>
</template>

<script>
import { ref, defineAsyncComponent } from 'vue'
const ProductModal = defineAsyncComponent(() => import('@/components/ProductModal.vue'))

export default {
  name: 'Product',
  components: { ProductModal },
  setup() {
    const showModal = ref(false)
    const products = ref([
      { id: 1, name: 'iPhone 15 Pro', price: 25000000, description: 'Premium smartphone with A17 Pro chip' },
      { id: 2, name: 'Samsung Galaxy S24', price: 22000000, description: 'Android flagship with built-in AI' },
      { id: 3, name: 'Google Pixel 8', price: 18000000, description: 'Pure Android experience with AI camera' },
      { id: 4, name: 'OnePlus 12', price: 20000000, description: 'Performance flagship with fast charging' },
    ])
    const loadProductModal = () => { showModal.value = true }
    const closeProductModal = () => { showModal.value = false }
    const addProduct = (p) => {
      products.value.push({ id: Math.max(...products.value.map(x => x.id)) + 1, ...p })
      closeProductModal()
    }
    const formatPrice = (price) => new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(price)
    return { products, showModal, loadProductModal, closeProductModal, addProduct, formatPrice }
  }
}
</script>

<style scoped>
.product { padding: 8px 0 40px; }

.page-header {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  gap: 16px;
  flex-wrap: wrap;
  background: var(--surface);
  border: 1px solid var(--border);
  border-radius: var(--radius);
  padding: 24px;
  margin-bottom: 20px;
}

.page-badge {
  font-size: 11px;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: .06em;
  color: var(--accent-light);
  background: rgba(99,102,241,.12);
  border-radius: 100px;
  padding: 2px 10px;
  margin-bottom: 8px;
  display: inline-block;
}

.page-header h1 { font-size: 22px; font-weight: 800; color: #f1f5f9; margin-bottom: 4px; }
.page-header p { font-size: 13px; color: var(--muted); }

.header-actions { display: flex; gap: 8px; align-items: center; flex-shrink: 0; }

.product-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(260px, 1fr));
  gap: 14px;
}

.product-card {
  background: var(--surface);
  border: 1px solid var(--border);
  border-radius: var(--radius);
  overflow: hidden;
  transition: border-color .2s, transform .2s;
}
.product-card:hover { border-color: rgba(99,102,241,.4); transform: translateY(-2px); }

.product-image {
  height: 160px;
  background: var(--surface-2, #21253a);
  display: flex;
  align-items: center;
  justify-content: center;
}
.product-emoji { font-size: 3rem; opacity: .6; }

.product-info { padding: 16px; }

.product-info h3 { font-size: 15px; font-weight: 700; color: #f1f5f9; margin-bottom: 6px; }

.product-price {
  font-size: 15px;
  font-weight: 700;
  color: var(--accent-light);
  margin-bottom: 6px;
}

.product-description { font-size: 13px; color: var(--muted); line-height: 1.5; margin-bottom: 14px; }

.btn {
  display: inline-flex; align-items: center; gap: 6px;
  font-size: 13px; font-weight: 600; padding: 8px 16px;
  border-radius: 7px; border: 1px solid transparent;
  cursor: pointer; transition: all .15s;
  text-decoration: none; font-family: inherit; white-space: nowrap;
}
.btn-primary { background: var(--accent); color: #fff; border-color: var(--accent); }
.btn-primary:hover { background: var(--accent-light); }
.btn-secondary { background: transparent; color: var(--text-2); border-color: var(--border); }
.btn-secondary:hover { color: var(--text); border-color: #475569; background: rgba(255,255,255,.04); }
.btn-outline { background: transparent; color: var(--accent-light); border-color: rgba(99,102,241,.3); font-size: 12px; padding: 5px 12px; }
.btn-outline:hover { background: rgba(99,102,241,.12); }
</style>
