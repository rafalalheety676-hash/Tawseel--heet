import React from 'react';
import { View, Text, ScrollView } from 'react-native';
import { TouchableOpacity, Image } from 'react-native';
import { TextInput } from 'react-native';
import { StyleSheet } from 'react-native';
import { useState, useEffect } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
var E = React.createElement;
var PIN = '246801';
function DF(a, b){ if(a){ return a; } return b; }
function MUL(a, b){ return a / (1 / b); }
var BASE = 'https://images.unsplash.com/';
var I1 = 'photo-1544025162-d76694265947?w=400';
var I2 = 'photo-1599487488170-d11ec9c172f0?w=400';
var I3 = 'photo-1535399831218-d5bd36d1a6b3?w=400';
var I4 = 'photo-1568901346375-23c9450c58cd?w=400';
var I5 = 'photo-1529006557810-274b9b2fc783?w=400';
var I7 = 'photo-1519708227418-c8fd9a32b7a2?w=400';
var I9 = 'photo-1547592166-23ac45744acd?w=400';
var P = [
{ id:'1', name:'Mashawi', price:12000, img:I1, rest:'Furat' },
{ id:'2', name:'Kabab Furat', price:11000, img:I2, rest:'Furat' },
{ id:'3', name:'Tikka', price:13000, img:I3, rest:'Furat' },
{ id:'4', name:'Kabab', price:10000, img:I2, rest:'Qalaa' },
{ id:'5', name:'Burger', price:8000, img:I4, rest:'Qalaa' },
{ id:'6', name:'Shawarma', price:7000, img:I5, rest:'Qalaa' },
{ id:'7', name:'Samak', price:15000, img:I3, rest:'Nahr' },
{ id:'8', name:'Fish Grill', price:16000, img:I7, rest:'Nahr' },
{ id:'9', name:'Soup', price:5000, img:I9, rest:'Nahr' }
];
var RESTS = [{ pin:'1111', name:'Furat' }, { pin:'2222', name:'Qalaa' }, { pin:'3333', name:'Nahr' }];
var S = StyleSheet.create({
page:{ flex:1, backgroundColor:'#0F0F0F', padding:12, paddingTop:30 },
logo:{ fontSize:22, fontWeight:'bold', color:'#F59E0B', textAlign:'center' },
card:{ backgroundColor:'#1E1E1E', padding:14, borderRadius:16, marginBottom:10 },
cardGrid:{ backgroundColor:'#1E1E1E', padding:10, borderRadius:16, marginBottom:10, width:'48%' },
title:{ fontSize:20, fontWeight:'bold', color:'#fff', textAlign:'center' },
sub:{ textAlign:'center', marginTop:4, color:'#aaa', fontSize:12 },
txtB:{ color:'#fff', fontWeight:'bold', fontSize:13 },
txtM:{ color:'#ccc', marginTop:4, fontSize:12 },
txtY:{ color:'#F59E0B', fontWeight:'bold', marginTop:4, fontSize:12 },
btn:{ backgroundColor:'#F59E0B', padding:12, borderRadius:14, alignItems:'center', marginTop:10 },
btn2:{ backgroundColor:'#2563EB', padding:12, borderRadius:14, alignItems:'center', marginTop:10 },
btn3:{ backgroundColor:'#22C55E', padding:12, borderRadius:14, alignItems:'center', marginTop:10 },
btnDel:{ backgroundColor:'#EF4444', padding:12, borderRadius:14, alignItems:'center', marginTop:10 },
btnBack:{ backgroundColor:'#1E1E1E', padding:9, borderRadius:10, width:80, alignItems:'center' },
input:{ backgroundColor:'#1E1E1E', color:'#fff', padding:11, borderRadius:14, marginTop:10, fontSize:13 },
img:{ width:'100%', height:120, borderRadius:12 },
grid:{ flexDirection:'row', flexWrap:'wrap', justifyContent:'space-between' },
rowCenter:{ flexDirection:'row', alignItems:'center', justifyContent:'space-between', marginTop:8 },
err:{ backgroundColor:'#FEE2E2', padding:9, borderRadius:10, marginTop:10, textAlign:'center', color:'#EF4444', fontWeight:'bold', fontSize:12 },
bottom:{ flexDirection:'row', backgroundColor:'#1E1E1E', padding:8, borderRadius:18, marginTop:10 },
bottomBtn:{ flex:1, alignItems:'center', padding:6 },
bottomTxt:{ color:'#fff', fontSize:10, marginTop:2, fontWeight:'bold' }
});
function BT(t, f, s, ts){ return E(TouchableOpacity, { style:s, onPress:f }, E(Text, { style:ts }, t)); }
export default function App(){
var a = useState({});
var cart = a[0];
var setCart = a[1];
var b = useState('');
var name = b[0];
var setName = b[1];
var c = useState('');
var phone = c[0];
var setPhone = c[1];
var d = useState('');
var address = d[0];
var setAddress = d[1];
var e = useState(false);
var isLogin = e[0];
var setIsLogin = e[1];
var f = useState('home');
var page = f[0];
var setPage = f[1];
var g = useState([]);
var orders = g[0];
var setOrders = g[1];
var h = useState('');
var msg = h[0];
var setMsg = h[1];
var i = useState('');
var pin = i[0];
var setPin = i[1];
var j = useState(false);
var isAdmin = j[0];
var setIsAdmin = j[1];
var k = useState('');
var myDriver = k[0];
var setMyDriver = k[1];
var l = useState(false);
var show = l[0];
var setShow = l[1];
var m2 = useState('');
var restPin = m2[0];
var setRestPin = m2[1];
var n2 = useState(false);
var isRest = n2[0];
var setIsRest = n2[1];
var o2 = useState('');
var restName = o2[0];
var setRestName = o2[1];
useEffect(function(){ AsyncStorage.getItem('hituser').then(function(v){ if(v){ var u = JSON.parse(v); setName(u.name); setPhone(u.phone); setIsLogin(true); } }); AsyncStorage.getItem('hitorders').then(function(v){ if(v){ setOrders(JSON.parse(v)); } }); },[]);
useEffect(function(){ AsyncStorage.setItem('hitorders', JSON.stringify(orders)); },[orders]);
function add(id){ var n2 = Object.assign({}, cart); n2[id] = DF(n2[id], 0) + 1; setCart(n2); }
function minus(id){ var n2 = Object.assign({}, cart); n2[id] = DF(n2[id], 0) - 1; if(n2[id] <= 0){ delete n2[id]; } setCart(n2); }
function login(){ if(name === ''){ setMsg('Write name'); return; } if(phone === ''){ setMsg('Write phone'); return; } AsyncStorage.setItem('hituser', JSON.stringify({ name:name, phone:phone })); setIsLogin(true); setMsg('Hello ' + name); }
function logout(){ AsyncStorage.removeItem('hituser'); setIsLogin(false); setName(''); setPhone(''); }
function sendOrder(){ if(address === ''){ setMsg('Write address'); return; } var items = P.filter(function(v){ return cart[v.id]; }).map(function(v){ return v.name; }).join(' - '); var first = P.filter(function(v){ return cart[v.id]; })[0]; var rest = first ? first.rest : 'Furat'; var no = { id:Date.now(), items:items, total:total + 2000, name:name, phone:phone, address:address, status:'Waiting', driver:'', rest:rest }; setOrders([no].concat(orders)); setCart({}); setShow(false); setPage('orders'); }
function takeOrder(id){ if(myDriver === ''){ setMsg('Choose driver name'); return; } var x = orders.map(function(v){ if(v.id === id){ return Object.assign({}, v, { driver:myDriver, status:'On Way' }); } return v; }); setOrders(x); setMsg('Order On Way'); }
function markDone(id){ var x = orders.map(function(v){ if(v.id === id){ return Object.assign({}, v, { status:'Delivered' }); } return v; }); setOrders(x); setMsg('Delivered'); }
function clearOrders(){ setOrders([]); setMsg('All Orders Cleared'); }
function checkPin(){ if(pin === PIN){ setIsAdmin(true); setMsg('Welcome Owner'); } else { setMsg('Wrong PIN'); } }
function checkRest(){ var found = null; for(var ii = 0; ii < RESTS.length; ii++){ if(RESTS[ii].pin === restPin){ found = RESTS[ii]; } } if(found){ setRestName(found.name); setIsRest(true); setMsg('Welcome ' + found.name); } else { setMsg('Wrong Restaurant PIN'); } }
var count = Object.values(cart).reduce(function(s, v){ return s + v; }, 0);
var total = 0;
for(var ii = 0; ii < P.length; ii++){ total = total + MUL(DF(cart[P[ii].id], 0), P[ii].price); }
function rProduct(v){ var im = E(Image, { source:{ uri:BASE + v.img }, style:S.img }); var t1 = E(Text, { style:S.txtB }, v.name + ' - ' + v.rest); var t2 = E(Text, { style:S.txtY }, v.price + ' IQD'); var b1 = E(TouchableOpacity, { onPress:function(){ minus(v.id); } }, E(Text, { style:S.txtB }, '-')); var t3 = E(Text, { style:S.txtB }, '' + DF(cart[v.id], 0)); var b2 = E(TouchableOpacity, { onPress:function(){ add(v.id); } }, E(Text, { style:S.txtB }, '+')); var row = E(View, { style:S.rowCenter }, b1, t3, b2); return E(View, { key:v.id, style:S.cardGrid }, im, t1, t2, row); }
function rOrder(v){ var t1 = E(Text, { style:S.txtB }, v.items + ' - ' + v.status); var t2 = E(Text, { style:S.txtM }, 'Customer: ' + v.name); var t3 = E(Text, { style:S.txtM }, 'Address: ' + v.address); var t4 = E(Text, { style:S.txtY }, 'Driver: ' + DF(v.driver, 'Waiting')); var t5 = E(Text, { style:S.txtM }, 'Total: ' + v.total); var t6 = E(Text, { style:S.txtY }, 'Status: ' + v.status + ' - ' + DF(v.rest, '')); return E(View, { key:v.id, style:S.card }, t1, t2, t3, t4, t5, t6); }
function rFree(v){ var t1 = E(Text, { style:S.txtB }, v.items + ' - ' + v.status); var t2 = E(Text, { style:S.txtM }, 'Customer: ' + v.name + ' - ' + v.address); var b1 = BT('Take Order', function(){ takeOrder(v.id); }, S.btn2, S.txtB); var b2 = BT('Delivered', function(){ markDone(v.id); }, S.btn3, S.txtB); return E(View, { key:v.id, style:S.card }, t1, t2, b1, b2); }
function rBottom(){ var b1 = E(TouchableOpacity, { style:S.bottomBtn, onPress:function(){ setPage('home'); } }, E(Text, { style:S.bottomTxt }, 'Home')); var b2 = E(TouchableOpacity, { style:S.bottomBtn, onPress:function(){ setPage('orders'); } }, E(Text, { style:S.bottomTxt }, 'Orders')); var b3 = E(TouchableOpacity, { style:S.bottomBtn, onPress:function(){ setPage('driver'); } }, E(Text, { style:S.bottomTxt }, 'Driver')); var b4 = E(TouchableOpacity, { style:S.bottomBtn, onPress:function(){ setPage('admin'); } }, E(Text, { style:S.bottomTxt }, 'Owner')); var b5 = E(TouchableOpacity, { style:S.bottomBtn, onPress:function(){ setPage('restaurant'); } }, E(Text, { style:S.bottomTxt }, 'Rest')); return E(View, { style:S.bottom }, b1, b2, b3, b4, b5); }
var err = null;
if(msg !== ''){ err = E(Text, { style:S.err }, msg); }
if(!isLogin){ var h1 = E(Text, { style:S.logo }, 'Tawseel Hit'); var h2 = E(Text, { style:S.title }, 'Customer Login'); var i1 = E(TextInput, { value:name, onChangeText:setName, placeholder:'Ali', placeholderTextColor:'#999', style:S.input }); var i2 = E(TextInput, { value:phone, onChangeText:setPhone, placeholder:'07800000000', placeholderTextColor:'#999', style:S.input }); var b1 = BT('Login', login, S.btn, S.txtB); return E(ScrollView, { style:S.page }, h1, h2, err, i1, i2, b1); }
if(page === 'restaurant'){ var h1 = BT('Back', function(){ setPage('home'); }, S.btnBack, S.txtB); var h2 = E(Text, { style:S.title }, 'Restaurant Owner'); var i1 = E(TextInput, { value:restPin, onChangeText:setRestPin, placeholder:'1111 - Furat, 2222 - Qalaa, 3333 - Nahr', placeholderTextColor:'#999', style:S.input }); var b1 = BT('Restaurant Login', checkRest, S.btn2, S.txtB); var myOrders = orders.filter(function(v){ return v.rest === restName; }); var h3 = E(Text, { style:S.txtB }, 'Restaurant: ' + restName + ' - Orders: ' + myOrders.length); if(!isRest){ return E(ScrollView, { style:S.page }, h1, h2, err, i1, b1); } return E(View, { style:S.page }, h1, h2, err, h3, E(ScrollView, null, myOrders.map(rOrder))); }
if(page === 'driver'){ var free = orders; var h1 = BT('Back', function(){ setPage('home'); }, S.btnBack, S.txtB); var h2 = E(Text, { style:S.title }, 'Driver - Hit'); var i1 = E(TextInput, { value:myDriver, onChangeText:setMyDriver, placeholder:'Driver Name', placeholderTextColor:'#999', style:S.input }); var h3 = E(Text, { style:S.txtB }, 'All Orders - Status:'); return E(ScrollView, { style:S.page }, h1, h2, err, i1, h3, free.map(rFree)); }
if(page === 'orders'){ var h1 = BT('Back', function(){ setPage('home'); }, S.btnBack, S.txtB); var h2 = E(Text, { style:S.title }, 'My Orders - Status'); return E(View, { style:S.page }, h1, h2, E(ScrollView, null, orders.map(rOrder))); }
if(page === 'admin'){ var h1 = BT('Back', function(){ setPage('home'); }, S.btnBack, S.txtB); var h2 = E(Text, { style:S.title }, 'Owner Only - PIN 246801'); var i1 = E(TextInput, { value:pin, onChangeText:setPin, placeholder:'123456', placeholderTextColor:'#999', style:S.input }); var b1 = BT('Owner Login', checkPin, S.btn2, S.txtB); var h3 = E(Text, { style:S.txtB }, 'Orders Count: ' + orders.length); var bDel = null; if(isAdmin){ bDel = BT('Clear All Orders', clearOrders, S.btnDel, S.txtB); } return E(ScrollView, { style:S.page }, h1, h2, err, i1, b1, h3, bDel); }
if(show){ var h1 = BT('Back', function(){ setShow(false); }, S.btnBack, S.txtB); var h2 = E(Text, { style:S.title }, 'Confirm Order'); var i1 = E(TextInput, { value:address, onChangeText:setAddress, placeholder:'Hit - Qalaa', placeholderTextColor:'#999', style:S.input }); var h3 = E(Text, { style:S.txtB }, 'Total: ' + (total + 2000)); var b1 = BT('Send Order', sendOrder, S.btn, S.txtB); return E(ScrollView, { style:S.page }, h1, h2, err, i1, h3, b1); }
var hBox = E(Text, { style:S.logo }, 'Tawseel Hit');
var hHi = E(Text, { style:S.sub }, 'Hello ' + name);
var bOut = BT('Logout', logout, S.btnBack, S.txtB);
var grid = E(View, { style:S.grid }, P.map(rProduct));
var cartBtn = BT('Confirm Order - ' + count, function(){ if(count === 0){ setMsg('Add item'); } else { setShow(true); } }, S.btn, S.txtB);
return E(View, { style:S.page }, hBox, hHi, bOut, err, E(ScrollView, null, grid), cartBtn, rBottom());
}