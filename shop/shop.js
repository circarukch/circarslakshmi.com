// Keeps each product's WhatsApp link in step with what the customer chose and typed.
(function(){
document.querySelectorAll('.item').forEach(function(f){
var a=f.querySelector('.send'),need=f.querySelector('textarea');
function sync(){
var c=f.querySelector('input:checked'),t=need.value.trim();
var m=['Shop enquiry: '+f.getAttribute('data-name'),'Type: '+c.value+(c.value==='Not sure yet'?', please advise':'')];
if(t)m.push('Need: '+t);
m.push('Please send me the price and delivery details.');
a.href='https://wa.me/919949000200?text='+encodeURIComponent(m.join('\n'));
}
f.addEventListener('input',sync);f.addEventListener('change',sync);
f.addEventListener('submit',function(e){e.preventDefault()});
window.addEventListener('pageshow',sync);sync();
});
})()
