<script setup lang="ts">
import { onMounted } from 'vue';
import { useAccountsStore } from './stores/accounts';
import AccountItem from './components/AccountItem.vue';
import { Plus } from '@element-plus/icons-vue';

const accountsStore = useAccountsStore();

const addAccount = () => {
  accountsStore.addAccount();
};

onMounted(() => {
  accountsStore.revalidateAllAccounts();
});
</script>

<template>
  <el-container class="common-layout">
    <el-header class="header">
      <h1>Учетные записи</h1>
      <el-button type="primary" :icon="Plus" @click="addAccount">Добавить учетную запись</el-button>
    </el-header>

    <el-main class="main">
      <el-alert type="info" :closable="false" show-icon class="hint-box">
        Для указания нескольких меток для одной пары логин/пароль используйте разделитель `;`
      </el-alert>

      <el-row :gutter="10" class="list-headers">
        <el-col :span="6"><strong>Метки</strong></el-col>
        <el-col :span="4"><strong>Тип записи</strong></el-col>
        <el-col :span="6"><strong>Логин</strong></el-col>
        <el-col :span="6"><strong>Пароль</strong></el-col>
        <el-col :span="2"></el-col>
      </el-row>

      <div v-if="accountsStore.accounts.length > 0">
        <AccountItem v-for="account in accountsStore.accounts" :key="account.id" :account="account"
          @update-account="accountsStore.updateAccount" @delete-account="accountsStore.removeAccount" />
      </div>
      <el-empty v-else description="Нет учетных записей"></el-empty>
    </el-main>
  </el-container>
</template>

<style scoped>
.common-layout {
  max-width: 1200px;
  margin: 20px auto;
  border: 1px solid #ebeef5;
  border-radius: 8px;
  box-shadow: 0 2px 12px 0 rgba(0, 0, 0, 0.1);
}

.header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  border-bottom: 1px solid #ebeef5;
  padding: 15px 20px;
}

.main {
  padding: 20px;
}

.hint-box {
  margin-bottom: 20px;
}

.list-headers {
  margin-bottom: 10px;
  padding: 0 10px;
  font-size: 0.9em;
  color: #606266;
}
</style>
