// 假设我们有一个模拟的邮箱注册列表  
let registeredEmails = ['test@example.com', 'another@example.com'];  
  
// 显示弹窗  
function showModal(modalId) {  
    let modal = document.getElementById(modalId);  
    modal.style.display = "block";  
}  
  
// 隐藏弹窗  
function hideModal(modalId) {  
    let modal = document.getElementById(modalId);  
    modal.style.display = "none";  
}  
  
// 关闭弹窗的点击事件  
document.querySelectorAll('.modal .close').forEach(function(el) {  
    el.addEventListener('click', function() {  
        hideModal(this.closest('.modal').id);  
    });  
});  
  
// 点击注册按钮显示注册弹窗  
document.getElementById('registerBtn').addEventListener('click', function() {  
    showModal('registerModal');  
});  
  
// 点击登录按钮显示登录弹窗  
document.getElementById('loginBtn').addEventListener('click', function() {  
    showModal('loginModal');  
});  
  
// 注册表单提交  
document.getElementById('registerForm').addEventListener('submit', function(e) {  
    e.preventDefault(); // 阻止表单默认提交  
    let email = document.getElementById('registerEmail').value;  
    let password = document.getElementById('registerPassword').value;  
  
    // 验证邮箱是否已注册  
    if (registeredEmails.includes(email)) {  
        alert('该邮箱已被注册，请尝试其他邮箱或登录。');