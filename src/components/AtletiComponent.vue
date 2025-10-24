<template>
    <h1>ATLETICO DE MADRID</h1>
    <img src="../assets/images/atmaviacion.webp"/>
    <h2>Ligas: {{ligas}}</h2>
</template>

<script>
    export default {
        name: "AtletiComponent",
        data (){
            return {
                ligas: 11
            }
        }
    }
</script>

<style>
    @import '../assets/css/estilos.css';
</style>