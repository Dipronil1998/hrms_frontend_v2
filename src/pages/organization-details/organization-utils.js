import { ORGANIZATION_CATEGORY } from "../organization/profile/profile-contants";

export function getOrganizationCategoryName(id) {
    const category = ORGANIZATION_CATEGORY.find(item => item.id === id);
    return category ? category.name : 'N/A';
  }