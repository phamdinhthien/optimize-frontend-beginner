<template>
  <div class="modal-overlay" @click="closeModal">
    <div class="modal-content" @click.stop>
      <div class="modal-header">
        <div>
          <div class="modal-badge">Lazy-loaded chunk</div>
          <h2>Add Product</h2>
        </div>
        <button @click="closeModal" class="close-btn">✕</button>
      </div>

      <div class="modal-body">
        <div class="chunk-info">
          <span class="chunk-icon">📦</span>
          <div>
            <div class="chunk-title">This component was lazy loaded!</div>
            <div class="chunk-desc">Check DevTools → Network for the <code>ProductModal-*.js</code> chunk.</div>
          </div>
        </div>

        <form @submit.prevent="handleSubmit" class="product-form">
          <div class="form-group">
            <label for="name">Product name</label>
            <input id="name" v-model="form.name" type="text" placeholder="Enter product name" required />
          </div>
          <div class="form-group">
            <label for="price">Price (VND)</label>
            <input id="price" v-model.number="form.price" type="number" placeholder="Enter price" min="0" step="1000" required />
          </div>
          <div class="form-group">
            <label for="description">Description</label>
            <textarea id="description" v-model="form.description" placeholder="Enter description" rows="3" required></textarea>
          </div>
          <div class="form-group">
            <label for="category">Category</label>
            <select id="category" v-model="form.category" required>
              <option value="">Select category</option>
              <option value="phone">Phone</option>
              <option value="laptop">Laptop</option>
              <option value="tablet">Tablet</option>
              <option value="accessory">Accessory</option>
            </select>
          </div>
          <div class="form-actions">
            <button type="button" @click="closeModal" class="btn btn-secondary">Cancel</button>
            <button type="submit" class="btn btn-primary" :disabled="!isFormValid">Add Product</button>
          </div>
        </form>
      </div>
    </div>
  </div>
</template>

<script>
import { ref, computed, onMounted } from 'vue'
export default {
  name: 'ProductModal',
  emits: ['close', 'add-product'],
  setup(props, { emit }) {
    const form = ref({ name: '', price: 0, description: '', category: '' })
    const isFormValid = computed(() =>
      form.value.name.trim() && form.value.price > 0 &&
      form.value.description.trim() && form.value.category
    )
    const closeModal = () => emit('close')
    const handleSubmit = () => {
      if (isFormValid.value) {
        emit('add-product', { ...form.value })
        form.value = { name: '', price: 0, description: '', category: '' }
      }
    }
    onMounted(() => {
      console.log('ProductModal lazy loaded!')
      document.querySelector('#name')?.focus()
    })
    return { form, isFormValid, closeModal, handleSubmit }
  }
}
</script>

<style scoped>
.modal-overlay {
  position: fixed; inset: 0;
  background: rgba(0,0,0,.7);
  display: flex; align-items: center; justify-content: center;
  z-index: 1000;
  animation: fadeIn .2s ease-out;
  padding: 16px;
}

.modal-content {
  background: var(--surface);
  border: 1px solid var(--border);
  border-radius: 14px;
  box-shadow: 0 24px 64px rgba(0,0,0,.5);
  max-width: 480px;
  width: 100%;
  max-height: 90vh;
  overflow-y: auto;
  animation: slideIn .25s ease-out;
}

.modal-header {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  padding: 20px 24px 16px;
  border-bottom: 1px solid var(--border);
}

.modal-badge {
  font-size: 11px;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: .06em;
  color: var(--accent-light);
  background: rgba(99,102,241,.12);
  border-radius: 100px;
  padding: 2px 8px;
  margin-bottom: 6px;
  display: inline-block;
}

.modal-header h2 { font-size: 18px; font-weight: 700; color: #f1f5f9; }

.close-btn {
  background: rgba(255,255,255,.06);
  border: 1px solid var(--border);
  color: var(--muted);
  width: 30px; height: 30px;
  border-radius: 6px;
  cursor: pointer;
  font-size: 14px;
  display: flex; align-items: center; justify-content: center;
  transition: all .15s;
  flex-shrink: 0;
}
.close-btn:hover { color: var(--text); border-color: #475569; }

.modal-body { padding: 20px 24px 24px; }

.chunk-info {
  display: flex;
  gap: 12px;
  background: rgba(99,102,241,.08);
  border: 1px solid rgba(99,102,241,.2);
  border-radius: 8px;
  padding: 14px 16px;
  margin-bottom: 20px;
}
.chunk-icon { font-size: 20px; flex-shrink: 0; }
.chunk-title { font-size: 13px; font-weight: 600; color: var(--text); margin-bottom: 3px; }
.chunk-desc { font-size: 12px; color: var(--muted); }

.product-form { display: flex; flex-direction: column; gap: 14px; }

.form-group { display: flex; flex-direction: column; gap: 6px; }

.form-group label { font-size: 13px; font-weight: 500; color: var(--text-2); }

.form-group input,
.form-group textarea,
.form-group select {
  background: var(--surface-2, #21253a);
  border: 1px solid var(--border);
  color: var(--text);
  border-radius: 7px;
  padding: 9px 12px;
  font-size: 14px;
  font-family: inherit;
  transition: border-color .15s;
  outline: none;
}
.form-group input:focus,
.form-group textarea:focus,
.form-group select:focus { border-color: var(--accent); }
.form-group textarea { resize: vertical; min-height: 80px; }
.form-group select option { background: #1a1d27; }

.form-actions { display: flex; gap: 10px; justify-content: flex-end; margin-top: 4px; }

.btn {
  display: inline-flex; align-items: center; gap: 6px;
  font-size: 13px; font-weight: 600; padding: 9px 18px;
  border-radius: 7px; border: 1px solid transparent;
  cursor: pointer; transition: all .15s; font-family: inherit;
}
.btn-primary { background: var(--accent); color: #fff; border-color: var(--accent); }
.btn-primary:hover:not(:disabled) { background: var(--accent-light); }
.btn-primary:disabled { opacity: .4; cursor: not-allowed; }
.btn-secondary { background: transparent; color: var(--text-2); border-color: var(--border); }
.btn-secondary:hover { color: var(--text); border-color: #475569; background: rgba(255,255,255,.04); }

code {
  font-family: 'Cascadia Code', 'Fira Code', Consolas, monospace;
  font-size: .85em; background: rgba(255,255,255,.08);
  border-radius: 4px; padding: 1px 5px; color: var(--accent-light);
}

@keyframes fadeIn { from { opacity: 0; } to { opacity: 1; } }
@keyframes slideIn { from { opacity: 0; transform: translateY(-12px) scale(.97); } to { opacity: 1; transform: none; } }
</style>
