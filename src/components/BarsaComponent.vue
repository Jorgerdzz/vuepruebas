<template>
    <h1>FC Barcelona</h1>
    <img src="../assets/images/barsa.jpg"/>
    <h2>Ligas: {{ligas}}</h2>
</template>

<script>
    export default {
        name: "BarsaComponent",
        data () {
            return {
                ligas: 28
            }
        }
    }
</script>

<style>
    @import '../assets/css/estilos.css';
</style>