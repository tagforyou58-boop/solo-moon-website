import './styles.css';

const menuButton = document.querySelector<HTMLButtonElement>('.menu-toggle');
const navigation = document.querySelector<HTMLElement>('.desktop-nav');

menuButton?.addEventListener('click', () => {
  const isOpen = navigation?.classList.toggle('open') ?? false;
  menuButton.setAttribute('aria-expanded', String(isOpen));
});

navigation?.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    navigation.classList.remove('open');
    menuButton?.setAttribute('aria-expanded', 'false');
  });
});

const socialModal = document.querySelector<HTMLElement>('#social-modal');
const socialOpen = document.querySelector<HTMLButtonElement>('#social-open');
const socialCloseButtons = socialModal?.querySelectorAll<HTMLElement>('[data-social-close]');
function closeSocialModal() {
  if (!socialModal) return;
  socialModal.hidden = true;
  document.body.classList.remove('social-modal-open');
  socialOpen?.focus();
}
socialOpen?.addEventListener('click', () => {
  if (!socialModal) return;
  socialModal.hidden = false;
  document.body.classList.add('social-modal-open');
  socialModal.querySelector<HTMLButtonElement>('.social-close')?.focus();
});
socialCloseButtons?.forEach(button => button.addEventListener('click', closeSocialModal));
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && socialModal && !socialModal.hidden) closeSocialModal();
});
