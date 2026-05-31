// ── EduPath App Entry Point ───────────────────────────────────────────────
(async () => {
  // Init DB
  await EduDB.init();
  await EduDB.seedCourses();
  await EduDB.getOrCreateUser();

  // Update streak
  const user = await EduDB.get('users', 1);
  const today    = new Date().toISOString().split('T')[0];
  const lastDate = user.lastActive?.split('T')[0];
  if (lastDate && lastDate !== today) {
    const diff = Math.floor((new Date(today) - new Date(lastDate)) / 86400000);
    const newStreak = diff === 1 ? (user.streak || 0) + 1 : 1;
    await EduDB.put('users', { ...user, streak: newStreak, lastActive: new Date().toISOString() });
  }

  // Init router & show splash
  Router.init();

  const hasSeen = await EduDB.getSetting('onboarded', false);
  if (hasSeen) {
    Router.showNav();
    Router.navigate('home');
  } else {
    await SplashPage.show();
    await EduDB.setSetting('onboarded', true);
  }

  // Global lesson click delegation
  document.getElementById('page-container').addEventListener('click', async (e) => {
    const lessonItem = e.target.closest('.lesson-item');
    if (lessonItem) {
      await LessonsPage.renderDetail(lessonItem.dataset.id);
    }
  });
})();
