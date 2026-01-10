# 🧪 Guia de Teste - API GymPass Style

## Pré-requisitos

- Servidor rodando: `npm run start:dev`
- Acessar documentação: http://localhost:3333/docs

---

## 📝 Ordem de Testes

### 1. Criar Usuário (Registro)

**POST** `/users`

```json
{
  "name": "João Silva",
  "email": "joao@example.com",
  "password": "123456"
}
```

✅ Esperado: `201 Created` (sem corpo de resposta)

---

### 2. Autenticar (Login)

**POST** `/sessions`

```json
{
  "email": "joao@example.com",
  "password": "123456"
}
```

✅ Esperado: `200 OK`

```json
{
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
}
```

**⚠️ IMPORTANTE:** Copie o token da resposta! Você vai precisar dele para as próximas requisições.

---

### 3. Configurar Autenticação no Scalar

No Scalar UI:

1. Clique em **"Authentication"** no topo ou na seção de cada requisição
2. Selecione **"bearerAuth"**
3. Cole o token (apenas o valor, sem "Bearer")
4. Todas as próximas requisições usarão esse token automaticamente

---

### 4. Ver Perfil do Usuário

**GET** `/me`

🔒 Requer autenticação (Bearer token configurado)

✅ Esperado: `200 OK`

```json
{
  "user": {
    "id": "uuid-aqui",
    "name": "João Silva",
    "email": "joao@example.com",
    "role": "MEMBER",
    "created_at": "2026-01-09T..."
  }
}
```

---

### 5. Criar Academia (apenas ADMIN)

**POST** `/gyms`

🔒 Requer: Bearer token + Role ADMIN

```json
{
  "title": "SmartFit Centro",
  "description": "Academia completa no centro da cidade",
  "phone": "11999999999",
  "latitude": -23.5505199,
  "longitude": -46.6333094
}
```

⚠️ **Nota:** Por padrão, usuários são criados como MEMBER. Para testar esta rota:

- Você precisa alterar manualmente no banco o role do usuário para ADMIN
- Ou criar um endpoint de seed para criar um admin

✅ Esperado (se ADMIN): `201 Created`

```json
{
  "gym": {
    "id": "uuid-aqui",
    "title": "SmartFit Centro",
    ...
  }
}
```

❌ Esperado (se MEMBER): `403 Forbidden`

---

### 6. Buscar Academias por Nome

**GET** `/gyms/search`

🔒 Requer autenticação

Query Parameters:

- `query`: "Smart" (termo de busca)
- `page`: 1

✅ Esperado: `200 OK`

```json
{
  "gyms": [
    {
      "id": "uuid",
      "title": "SmartFit Centro",
      "description": "...",
      "phone": "...",
      "latitude": -23.5505199,
      "longitude": -46.6333094
    }
  ]
}
```

---

### 7. Buscar Academias Próximas

**GET** `/gyms/nearby`

🔒 Requer autenticação

Query Parameters:

- `latitude`: -23.5505199
- `longitude`: -46.6333094
- `page`: 1

✅ Esperado: `200 OK` com lista de gyms num raio de 10km

---

### 8. Fazer Check-in

**POST** `/gyms/:gymId/check-ins`

🔒 Requer autenticação

Substitua `:gymId` pelo ID de uma academia criada.

```json
{
  "userLatitude": -23.5505199,
  "userLongitude": -46.6333094
}
```

⚠️ **Validações:**

- Usuário deve estar a no máximo 100m da academia
- Usuário não pode fazer mais de 1 check-in no mesmo dia

✅ Esperado: `201 Created` (sem corpo)

---

### 9. Ver Histórico de Check-ins

**GET** `/check-ins/history`

🔒 Requer autenticação

Query Parameters:

- `page`: 1

✅ Esperado: `200 OK`

```json
{
  "checkIns": [
    {
      "id": "uuid",
      "user_id": "uuid",
      "gym_id": "uuid",
      "validated_at": null,
      "created_at": "2026-01-09T..."
    }
  ]
}
```

---

### 10. Ver Métricas (Total de Check-ins)

**GET** `/check-ins/metrics`

🔒 Requer autenticação

✅ Esperado: `200 OK`

```json
{
  "checkInsCount": 5
}
```

---

### 11. Validar Check-in (apenas ADMIN)

**PATCH** `/check-ins/:checkInId/validate`

🔒 Requer: Bearer token + Role ADMIN

Substitua `:checkInId` pelo ID de um check-in criado.

⚠️ **Validação:** Check-in deve ter sido criado há no máximo 20 minutos.

✅ Esperado (se ADMIN): `200 OK` (sem corpo)
❌ Esperado (se MEMBER): `403 Forbidden`

---

### 12. Renovar Token

**PATCH** `/token/refresh`

🔒 Requer: Refresh token no cookie

✅ Esperado: `200 OK`

```json
{
  "token": "novo-token-jwt..."
}
```

---

## 🐛 Problemas Comuns

### ❌ 401 Unauthorized

- **Causa:** Token não configurado ou inválido
- **Solução:**
  1. Faça login novamente (POST `/sessions`)
  2. Copie o novo token
  3. Configure no Scalar (seção Authentication)

### ❌ 403 Forbidden

- **Causa:** Usuário não tem permissão (rota requer ADMIN)
- **Solução:** Altere o role do usuário no banco para "ADMIN"

### ❌ 409 Conflict

- **Causa:** Email já cadastrado (ao registrar)
- **Solução:** Use outro email ou faça login com o existente

### ❌ 400 Bad Request

- **Causa:** Validação falhou (campos inválidos)
- **Solução:** Verifique o schema e corrija os dados enviados

---

## 💡 Dicas

1. **Sempre comece registrando e fazendo login** para obter o token
2. **Configure o token globalmente** no Scalar para não precisar repetir em cada requisição
3. **Para testar rotas ADMIN**, você precisa alterar o role no banco de dados
4. **Use o botão "Try it out"** no Scalar para preencher automaticamente exemplos
5. **Veja os schemas** na documentação para saber exatamente quais campos são obrigatórios

---

## 🔧 Comandos Úteis

```bash
# Iniciar servidor de desenvolvimento
npm run start:dev

# Rodar testes
npm test

# Rodar testes E2E
npm run test:e2e

# Ver cobertura de testes
npm run test:coverage

# Abrir Prisma Studio (GUI do banco)
npx prisma studio
```

---

## 📚 Recursos Adicionais

- Documentação interativa: http://localhost:3333/docs
- Prisma Studio: http://localhost:5555 (se rodando)
- Repositório: https://github.com/eracksonsouza/controle-pessoas-academia-API-COM-SOLID
