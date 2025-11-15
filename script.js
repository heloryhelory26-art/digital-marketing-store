// script.js — gestion session, panier, langue, navigation et paiements simulés


// Utils
const qs = s => document.querySelector(s);
const qsa = s => Array.from(document.querySelectorAll(s));
const money = n => n.toString().replace(/\B(?=(\d{3})+(?!\d))/g," ") + ' FCFA';


// Data sample
const PRODUCTS = [
{id:'dm-kit-seo', title:{fr:'Kit SEO Essentiel', en:'SEO Kit Essentials'}, price:15000, type:'digital'},
{id:'dm-logo-pro', title:{fr:'Pack Logo Pro', en:'Pro Logo Pack'}, price:12000, type:'service'},
{id:'dm-mug-brand', title:{fr:'Mug Brandé', en:'Branded Mug'}, price:4500, type:'physical'},
{id:'dm-course-ads', title:{fr:'Cours Publicité FB', en:'FB Ads Course'}, price:8000, type:'digital'},
{id: