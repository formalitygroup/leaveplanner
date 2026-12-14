// Supabase connection for saving the planner (same project as the policy approval site).
// Both values are safe to be public: the database only allows the site's load and save functions,
// and both need a view or edit code.
// Leave them empty and the site still works, saving in this browser only.
window.LP_CFG = {
  url: 'https://qgifcyesroehduzjkwqp.supabase.co',
  key: 'sb_publishable_q1ObUNFi5mRJsfQHuwsZFQ_g99wl-BG'
};
