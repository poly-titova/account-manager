<script setup lang="ts">
import { Delete, View, Hide } from '@element-plus/icons-vue';
</script>

<template>
  <el-row :gutter="10" align="middle" class="account-item">
    <el-col :span="6">
      <el-input placeholder="Метка (через ;)" maxlength="50" />
    </el-col>

    <el-col :span="4">
      <el-select placeholder="Тип записи">
        <el-option label="Локальная" value="Локальная"></el-option>
        <el-option label="LDAP" value="LDAP"></el-option>
      </el-select>
    </el-col>

    <el-col :span="6">
      <el-input placeholder="Логин" maxlength="100" />
    </el-col>

    <el-col :span="6">
      <el-input placeholder="Пароль" maxlength="100">
        <template #append>
          <el-button :icon="View" />
        </template>
      </el-input>
    </el-col>

    <el-col :span="2">
      <el-button type="danger" :icon="Delete" />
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
</style>