export const statuses = {
  pending: 'Отправляется…',
  accepted: 'Принято к отправке',
  rejected: 'Ошибка',
  unknown: 'Не подтверждено',
};
export const time = new Intl.DateTimeFormat('ru', { hour: '2-digit', minute: '2-digit' });
