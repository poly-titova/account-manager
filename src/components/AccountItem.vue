<script setup lang="ts">
import { ref, watch, computed } from 'vue';
import type { Account } from '../types';
import { Delete, View, Hide } from '@element-plus/icons-vue';
import { useAccountsStore } from '../stores/accounts';

const props = defineProps<{
  account: Account;
}>();

const emit = defineEmits<{
  (e: 'update-account', account: Account): void;
  (e: 'delete-account', id: string): void;
}>();

const accountsStore = useAccountsStore();

const internalAccount = ref<Account>({ ...props.account });

watch(() => props.account, (newVal) => {
  internalAccount.value = { ...newVal };
}, { deep: true });

const showPassword = ref(false);
const passwordFieldType = computed(() => (showPassword.value ? 'text' : 'password'));
const passwordVisibilityIcon = computed(() => (showPassword.value ? Hide : View));
const spanLogin = computed(() => (internalAccount.value.type === 'Локальная' ? 6 : 12));
const spanPassword = computed(() => (internalAccount.value.type === 'Локальная' ? 6 : 0));

const togglePasswordVisibility = () => {
  showPassword.value = !showPassword.value;
};

const onFieldChange = (field: keyof Account) => {
  if (field === 'type' && internalAccount.value.type === 'LDAP') {
    internalAccount.value.password = null;
    internalAccount.value.errors.password = false;
  } else if (field === 'type' && internalAccount.value.type === 'Локальная' && internalAccount.value.password === null) {
     internalAccount.value.password = '';
  }

  accountsStore.updateAccount(internalAccount.value);
};
</script>

<template>
  <el-row :gutter="10" align="middle" class="account-item">
    <el-col :span="6">
      <div style="padding: 1px;" :class="{ 'is-error': internalAccount.errors.login }">
        <el-input
          v-model="internalAccount.label"
          placeholder="Метка (через ;)"
          maxlength="50"
          @blur="onFieldChange('label')"
        />
      </div>
    </el-col>

    <el-col :span="4">
      <el-select
        v-model="internalAccount.type"
        placeholder="Тип записи"
        @change="onFieldChange('type')"
      >
        <el-option label="Локальная" value="Локальная"></el-option>
        <el-option label="LDAP" value="LDAP"></el-option>
      </el-select>
    </el-col>

    <el-col :span="spanLogin">
      <div style="padding: 1px;" :class="{ 'is-error': internalAccount.errors.login }">
        <el-input
          v-model="internalAccount.login"
          placeholder="Логин"
          maxlength="100"
          @blur="onFieldChange('login')"
        />
      </div>
    </el-col>

    <el-col :span="spanPassword">
      <div style="padding: 1px;" :class="{ 'is-error': internalAccount.errors.password }">
        <el-input
          v-if="internalAccount.type === 'Локальная'"
          v-model="internalAccount.password"
          :type="passwordFieldType"
          placeholder="Пароль"
          maxlength="100"
          @blur="onFieldChange('password')"
        >
          <template #append>
            <el-button :icon="passwordVisibilityIcon" @click="togglePasswordVisibility" />
          </template>
        </el-input>
      </div>
    </el-col>

    <el-col :span="2">
      <el-button type="danger" :icon="Delete" @click="emit('delete-account', internalAccount.id)" />
    </el-col>
  </el-row>
</template>

<style scoped>
.account-item {
  margin-bottom: 10px;
  border: 1px solid #dcdfe6;
  padding: 10px;
  border-radius: 4px;
}

.is-error {
  background-color: #f56c6c;
  border-radius: 4px;
}
</style>